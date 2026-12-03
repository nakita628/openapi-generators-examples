import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdministratorSchema = v.pipe(
  v.partial(v.object({ email: v.pipe(v.string(), v.description("The admin's email address.")) })),
  v.description(
    'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
  ),
)

export type Administrator = v.InferOutput<typeof AdministratorSchema>

export const AdministratorWebTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('An opaque token to be passed to the Play front-end to generate an iframe.'),
      ),
    }),
  ),
  v.description('A token authorizing an admin to access an iframe.'),
)

export type AdministratorWebToken = v.InferOutput<typeof AdministratorWebTokenSchema>

export const AdministratorWebTokenSpecManagedConfigurationsSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the Managed Configuration page is displayed. Default is true.'),
    ),
  }),
)

export type AdministratorWebTokenSpecManagedConfigurations = v.InferOutput<
  typeof AdministratorWebTokenSpecManagedConfigurationsSchema
>

export const AdministratorWebTokenSpecPlaySearchSchema = v.partial(
  v.object({
    approveApps: v.pipe(
      v.boolean(),
      v.description('Allow access to the iframe in approve mode. Default is false.'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the managed Play Search apps page is displayed. Default is true.'),
    ),
  }),
)

export type AdministratorWebTokenSpecPlaySearch = v.InferOutput<
  typeof AdministratorWebTokenSpecPlaySearchSchema
>

export const AdministratorWebTokenSpecPrivateAppsSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the Private Apps page is displayed. Default is true.'),
    ),
  }),
)

export type AdministratorWebTokenSpecPrivateApps = v.InferOutput<
  typeof AdministratorWebTokenSpecPrivateAppsSchema
>

export const AdministratorWebTokenSpecStoreBuilderSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the Organize apps page is displayed. Default is true.'),
    ),
  }),
)

export type AdministratorWebTokenSpecStoreBuilder = v.InferOutput<
  typeof AdministratorWebTokenSpecStoreBuilderSchema
>

export const AdministratorWebTokenSpecWebAppsSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the Web Apps page is displayed. Default is true.'),
    ),
  }),
)

export type AdministratorWebTokenSpecWebApps = v.InferOutput<
  typeof AdministratorWebTokenSpecWebAppsSchema
>

export const AdministratorWebTokenSpecZeroTouchSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
      ),
    ),
  }),
)

export type AdministratorWebTokenSpecZeroTouch = v.InferOutput<
  typeof AdministratorWebTokenSpecZeroTouchSchema
>

export const AdministratorWebTokenSpecSchema = v.pipe(
  v.partial(
    v.object({
      managedConfigurations: v.pipe(
        AdministratorWebTokenSpecManagedConfigurationsSchema,
        v.description('Options for displaying the Managed Configuration page.'),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
        ),
      ),
      permission: v.pipe(
        v.array(v.picklist(['unknown', 'approveApps', 'manageMcm'])),
        v.description('Deprecated. Use PlaySearch.approveApps.'),
      ),
      playSearch: v.pipe(
        AdministratorWebTokenSpecPlaySearchSchema,
        v.description('Options for displaying the managed Play Search apps page.'),
      ),
      privateApps: v.pipe(
        AdministratorWebTokenSpecPrivateAppsSchema,
        v.description('Options for displaying the Private Apps page.'),
      ),
      storeBuilder: v.pipe(
        AdministratorWebTokenSpecStoreBuilderSchema,
        v.description('Options for displaying the Organize apps page.'),
      ),
      webApps: v.pipe(
        AdministratorWebTokenSpecWebAppsSchema,
        v.description('Options for displaying the Web Apps page.'),
      ),
      zeroTouch: v.pipe(
        AdministratorWebTokenSpecZeroTouchSchema,
        v.description('Options for displaying the Zero Touch page.'),
      ),
    }),
  ),
  v.description(
    'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
  ),
)

export type AdministratorWebTokenSpec = v.InferOutput<typeof AdministratorWebTokenSpecSchema>

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist([
          'bool',
          'string',
          'integer',
          'choice',
          'multiselect',
          'hidden',
          'bundle',
          'bundleArray',
        ]),
        v.description('The type of the value being provided.'),
      ),
      valueBool: v.pipe(
        v.boolean(),
        v.description('The boolean value - this will only be present if type is bool.'),
      ),
      valueInteger: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The integer value - this will only be present if type is integer.'),
      ),
      valueMultiselect: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of string values - this will only be present if type is multiselect.',
        ),
      ),
      valueString: v.pipe(
        v.string(),
        v.description(
          'The string value - this will be present for types string, choice and hidden.',
        ),
      ),
    }),
  ),
  v.description('A typed value for the restriction.'),
)

export type AppRestrictionsSchemaRestrictionRestrictionValue = v.InferOutput<
  typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema
>

type AppRestrictionsSchemaRestrictionType = {
  defaultValue?:
    | v.InferOutput<typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema>
    | undefined
  description?: string | undefined
  entry?: string[] | undefined
  entryValue?: string[] | undefined
  key?: string | undefined
  nestedRestriction?: AppRestrictionsSchemaRestrictionType[] | undefined
  restrictionType?:
    | 'bool'
    | 'string'
    | 'integer'
    | 'choice'
    | 'multiselect'
    | 'hidden'
    | 'bundle'
    | 'bundleArray'
    | undefined
  title?: string | undefined
}

export const AppRestrictionsSchemaRestrictionSchema: v.GenericSchema<AppRestrictionsSchemaRestrictionType> =
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          AppRestrictionsSchemaRestrictionRestrictionValueSchema,
          v.description(
            'The default value of the restriction. bundle and bundleArray restrictions never have a default value.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'A longer description of the restriction, giving more detail of what it affects.',
          ),
        ),
        entry: v.pipe(
          v.array(v.string()),
          v.description(
            "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
          ),
        ),
        entryValue: v.pipe(
          v.array(v.string()),
          v.description(
            "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
          ),
        ),
        nestedRestriction: v.pipe(
          v.array(v.lazy(() => AppRestrictionsSchemaRestrictionSchema)),
          v.description(
            'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
          ),
        ),
        restrictionType: v.pipe(
          v.picklist([
            'bool',
            'string',
            'integer',
            'choice',
            'multiselect',
            'hidden',
            'bundle',
            'bundleArray',
          ]),
          v.description('The type of the restriction.'),
        ),
        title: v.pipe(v.string(), v.description('The name of the restriction.')),
      }),
    ),
    v.description(
      'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
    ),
  )

export type AppRestrictionsSchemaRestriction = v.InferOutput<
  typeof AppRestrictionsSchemaRestrictionSchema
>

export const AppRestrictionsSchemaSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Deprecated.')),
      restrictions: v.pipe(
        v.array(AppRestrictionsSchemaRestrictionSchema),
        v.description('The set of restrictions that make up this schema.'),
      ),
    }),
  ),
  v.description(
    'Represents the list of app restrictions available to be pre-configured for the product.',
  ),
)

export type AppRestrictionsSchema = v.InferOutput<typeof AppRestrictionsSchemaSchema>

export const AppRestrictionsSchemaChangeEventSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description(
    'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
  ),
)

export type AppRestrictionsSchemaChangeEvent = v.InferOutput<
  typeof AppRestrictionsSchemaChangeEventSchema
>

export const KeyedAppStateSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
        ),
      ),
      severity: v.pipe(
        v.picklist(['severityUnknown', 'severityInfo', 'severityError']),
        v.description('Severity of the app state. This field will always be present.'),
      ),
      stateTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
  ),
)

export type KeyedAppState = v.InferOutput<typeof KeyedAppStateSchema>

export const AppStateSchema = v.pipe(
  v.partial(
    v.object({
      keyedAppState: v.pipe(
        v.array(KeyedAppStateSchema),
        v.description('List of keyed app states. This field will always be present.'),
      ),
      packageName: v.pipe(
        v.string(),
        v.description('The package name of the app. This field will always be present.'),
      ),
    }),
  ),
  v.description('List of states set by the app.'),
)

export type AppState = v.InferOutput<typeof AppStateSchema>

export const AppUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description(
    'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
  ),
)

export type AppUpdateEvent = v.InferOutput<typeof AppUpdateEventSchema>

export const AppVersionSchema = v.pipe(
  v.partial(
    v.object({
      isProduction: v.pipe(v.boolean(), v.description('True if this version is a production APK.')),
      track: v.pipe(
        v.picklist(['appTrackUnspecified', 'production', 'beta', 'alpha']),
        v.description('Deprecated, use trackId instead.'),
      ),
      trackId: v.pipe(
        v.array(v.string()),
        v.description(
          "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
        ),
      ),
      versionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Unique increasing identifier for the app version.'),
      ),
      versionString: v.pipe(
        v.string(),
        v.description(
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
        ),
      ),
    }),
  ),
  v.description('This represents a single version of the app.'),
)

export type AppVersion = v.InferOutput<typeof AppVersionSchema>

export const ApprovalUrlInfoSchema = v.pipe(
  v.partial(
    v.object({
      approvalUrl: v.pipe(
        v.string(),
        v.description(
          "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
        ),
      ),
    }),
  ),
  v.description('Information on an approval URL.'),
)

export type ApprovalUrlInfo = v.InferOutput<typeof ApprovalUrlInfoSchema>

export const AuthenticationTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
        ),
      ),
    }),
  ),
  v.description(
    "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
  ),
)

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const AutoInstallConstraintSchema = v.pipe(
  v.partial(
    v.object({
      chargingStateConstraint: v.pipe(
        v.picklist([
          'chargingStateConstraintUnspecified',
          'chargingNotRequired',
          'chargingRequired',
        ]),
        v.description('Charging state constraint.'),
      ),
      deviceIdleStateConstraint: v.pipe(
        v.picklist([
          'deviceIdleStateConstraintUnspecified',
          'deviceIdleNotRequired',
          'deviceIdleRequired',
        ]),
        v.description('Device idle state constraint.'),
      ),
      networkTypeConstraint: v.pipe(
        v.picklist(['networkTypeConstraintUnspecified', 'anyNetwork', 'unmeteredNetwork']),
        v.description('Network type constraint.'),
      ),
    }),
  ),
  v.description(
    'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
  ),
)

export type AutoInstallConstraint = v.InferOutput<typeof AutoInstallConstraintSchema>

export const AutoInstallPolicySchema = v.partial(
  v.object({
    autoInstallConstraint: v.pipe(
      v.array(AutoInstallConstraintSchema),
      v.description(
        'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
      ),
    ),
    autoInstallMode: v.pipe(
      v.picklist([
        'autoInstallModeUnspecified',
        'doNotAutoInstall',
        'autoInstallOnce',
        'forceAutoInstall',
      ]),
      v.description('The auto-install mode. If unset defaults to "doNotAutoInstall".'),
    ),
    autoInstallPriority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The priority of the install, as an unsigned integer. A lower number means higher priority.',
      ),
    ),
    minimumVersionCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
      ),
    ),
  }),
)

export type AutoInstallPolicy = v.InferOutput<typeof AutoInstallPolicySchema>

export const VariableSetSchema = v.pipe(
  v.partial(
    v.object({
      placeholder: v.pipe(v.string(), v.description('The placeholder string; defined by EMM.')),
      userValue: v.pipe(
        v.string(),
        v.description('The value of the placeholder, specific to the user.'),
      ),
    }),
  ),
  v.description(
    "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
  ),
)

export type VariableSet = v.InferOutput<typeof VariableSetSchema>

export const ConfigurationVariablesSchema = v.pipe(
  v.partial(
    v.object({
      mcmId: v.pipe(v.string(), v.description('The ID of the managed configurations settings.')),
      variableSet: v.pipe(
        v.array(VariableSetSchema),
        v.description('The variable set that is attributed to the user.'),
      ),
    }),
  ),
  v.description(
    'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
  ),
)

export type ConfigurationVariables = v.InferOutput<typeof ConfigurationVariablesSchema>

export const CreateEnrollmentTokenResponseSchema = v.pipe(
  v.partial(v.object({ enrollmentToken: v.pipe(v.string(), v.description('Enrollment token.')) })),
  v.description('Response message for create enrollment token.'),
)

export type CreateEnrollmentTokenResponse = v.InferOutput<
  typeof CreateEnrollmentTokenResponseSchema
>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      durationMs: v.pipe(
        v.string(),
        v.description(
          'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
        ),
      ),
      startTimeAfterMidnightMs: v.pipe(
        v.string(),
        v.description(
          'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
        ),
      ),
    }),
  ),
  v.description(
    'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
  ),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const EnterpriseAuthenticationAppLinkConfigSchema = v.pipe(
  v.partial(v.object({ uri: v.pipe(v.string(), v.description('An authentication url.')) })),
  v.description(
    'An authentication URL configuration for the authenticator app of an identity provider.',
  ),
)

export type EnterpriseAuthenticationAppLinkConfig = v.InferOutput<
  typeof EnterpriseAuthenticationAppLinkConfigSchema
>

type ManagedPropertyType = {
  key?: string | undefined
  valueBool?: boolean | undefined
  valueBundle?: v.InferOutput<typeof ManagedPropertyBundleSchema> | undefined
  valueBundleArray?: v.InferOutput<typeof ManagedPropertyBundleSchema>[] | undefined
  valueInteger?: number | undefined
  valueString?: string | undefined
  valueStringArray?: string[] | undefined
}

export const ManagedPropertySchema: v.GenericSchema<ManagedPropertyType> = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The unique key that identifies the property.')),
      valueBool: v.pipe(
        v.boolean(),
        v.description(
          'The boolean value - this will only be present if type of the property is bool.',
        ),
      ),
      valueBundle: v.pipe(
        v.lazy(() => ManagedPropertyBundleSchema),
        v.description(
          'The bundle of managed properties - this will only be present if type of the property is bundle.',
        ),
      ),
      valueBundleArray: v.pipe(
        v.array(v.lazy(() => ManagedPropertyBundleSchema)),
        v.description(
          'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
        ),
      ),
      valueInteger: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The integer value - this will only be present if type of the property is integer.',
        ),
      ),
      valueString: v.pipe(
        v.string(),
        v.description(
          'The string value - this will only be present if type of the property is string, choice or hidden.',
        ),
      ),
      valueStringArray: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of string values - this will only be present if type of the property is multiselect.',
        ),
      ),
    }),
  ),
  v.description(
    "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
  ),
)

export type ManagedProperty = v.InferOutput<typeof ManagedPropertySchema>

type ManagedPropertyBundleType = {
  managedProperty?: v.InferOutput<typeof ManagedPropertySchema>[] | undefined
}

export const ManagedPropertyBundleSchema: v.GenericSchema<ManagedPropertyBundleType> = v.pipe(
  v.partial(
    v.object({
      managedProperty: v.pipe(
        v.array(v.lazy(() => ManagedPropertySchema)),
        v.description('The list of managed properties.'),
      ),
    }),
  ),
  v.description('A bundle of managed properties.'),
)

export type ManagedPropertyBundle = v.InferOutput<typeof ManagedPropertyBundleSchema>

export const ManagedConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      configurationVariables: v.pipe(
        ConfigurationVariablesSchema,
        v.description(
          'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('Deprecated.')),
      managedProperty: v.pipe(
        v.array(ManagedPropertySchema),
        v.description('The set of managed properties for this configuration.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
        ),
      ),
    }),
  ),
  v.description(
    "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
  ),
)

export type ManagedConfiguration = v.InferOutput<typeof ManagedConfigurationSchema>

export const ProductPolicySchema = v.pipe(
  v.partial(
    v.object({
      autoInstallPolicy: v.pipe(
        AutoInstallPolicySchema,
        v.description('The auto-install policy for the product.'),
      ),
      autoUpdateMode: v.pipe(
        v.picklist([
          'autoUpdateModeUnspecified',
          'autoUpdateDefault',
          'autoUpdatePostponed',
          'autoUpdateHighPriority',
        ]),
        v.description('The auto-update mode for the product.'),
      ),
      enterpriseAuthenticationAppLinkConfigs: v.pipe(
        v.array(EnterpriseAuthenticationAppLinkConfigSchema),
        v.description(
          "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
        ),
      ),
      managedConfiguration: v.pipe(
        ManagedConfigurationSchema,
        v.description('The managed configuration for the product.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description('The ID of the product. For example, "app:com.google.android.gm".'),
      ),
      trackIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
        ),
      ),
      tracks: v.pipe(
        v.array(v.picklist(['appTrackUnspecified', 'production', 'beta', 'alpha'])),
        v.description('Deprecated. Use trackIds instead.'),
      ),
    }),
  ),
  v.description('The policy for a product.'),
)

export type ProductPolicy = v.InferOutput<typeof ProductPolicySchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      autoUpdatePolicy: v.pipe(
        v.picklist([
          'autoUpdatePolicyUnspecified',
          'choiceToTheUser',
          'never',
          'wifiOnly',
          'always',
        ]),
        v.description(
          'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
        ),
      ),
      deviceReportPolicy: v.pipe(
        v.picklist([
          'deviceReportPolicyUnspecified',
          'deviceReportDisabled',
          'deviceReportEnabled',
        ]),
        v.description(
          'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
        ),
      ),
      maintenanceWindow: v.pipe(
        MaintenanceWindowSchema,
        v.description(
          'The maintenance window defining when apps running in the foreground should be updated.',
        ),
      ),
      productAvailabilityPolicy: v.pipe(
        v.picklist(['productAvailabilityPolicyUnspecified', 'whitelist', 'all']),
        v.description(
          'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
        ),
      ),
      productPolicy: v.pipe(
        v.array(ProductPolicySchema),
        v.description(
          'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
        ),
      ),
    }),
  ),
  v.description('The device policy for a given managed device.'),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const DeviceReportSchema = v.pipe(
  v.partial(
    v.object({
      appState: v.pipe(
        v.array(AppStateSchema),
        v.description(
          "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
        ),
      ),
      lastUpdatedTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description('Device report updated with the latest app states for managed apps on the device.'),
)

export type DeviceReport = v.InferOutput<typeof DeviceReportSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      androidId: v.pipe(
        v.string(),
        v.description(
          'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
        ),
      ),
      device: v.pipe(
        v.string(),
        v.description(
          'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
        ),
      ),
      latestBuildFingerprint: v.pipe(
        v.string(),
        v.description('The build fingerprint of the device if known.'),
      ),
      maker: v.pipe(
        v.string(),
        v.description(
          'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
        ),
      ),
      managementType: v.pipe(
        v.picklist(['managedDevice', 'managedProfile', 'containerApp', 'unmanagedProfile']),
        v.description(
          'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description('The model name of the device. This comes from android.os.Build.MODEL.'),
      ),
      policy: v.pipe(PolicySchema, v.description('The policy enforced on the device.')),
      product: v.pipe(
        v.string(),
        v.description('The product name of the device. This comes from android.os.Build.PRODUCT.'),
      ),
      report: v.pipe(
        DeviceReportSchema,
        v.description('The device report updated with the latest app states.'),
      ),
      retailBrand: v.pipe(
        v.string(),
        v.description(
          'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
        ),
      ),
      sdkVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('API compatibility version.'),
      ),
    }),
  ),
  v.description(
    'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
  ),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceReportUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('The Android ID of the device. This field will always be present.'),
      ),
      report: v.pipe(
        DeviceReportSchema,
        v.description(
          'The device report updated with the latest app states. This field will always be present.',
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user. This field will always be present.'),
      ),
    }),
  ),
  v.description('An event generated when an updated device report is available.'),
)

export type DeviceReportUpdateEvent = v.InferOutput<typeof DeviceReportUpdateEventSchema>

export const DeviceStateSchema = v.pipe(
  v.partial(
    v.object({
      accountState: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
        ),
      ),
    }),
  ),
  v.description(
    "The state of a user's device, as accessed by the getState and setState methods on device resources.",
  ),
)

export type DeviceState = v.InferOutput<typeof DeviceStateSchema>

export const DevicesListResponseSchema = v.partial(
  v.object({ device: v.pipe(v.array(DeviceSchema), v.description('A managed device.')) }),
)

export type DevicesListResponse = v.InferOutput<typeof DevicesListResponseSchema>

export const GoogleAuthenticationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      dedicatedDevicesAllowed: v.pipe(
        v.picklist(['dedicatedDevicesAllowedUnspecified', 'disallowed', 'allowed']),
        v.description('Whether dedicated devices are allowed.'),
      ),
      googleAuthenticationRequired: v.pipe(
        v.picklist(['googleAuthenticationRequiredUnspecified', 'notRequired', 'required']),
        v.description('Whether Google authentication is required.'),
      ),
    }),
  ),
  v.description('Contains settings for Google-provided user authentication.'),
)

export type GoogleAuthenticationSettings = v.InferOutput<typeof GoogleAuthenticationSettingsSchema>

export const EnterpriseSchema = v.pipe(
  v.partial(
    v.object({
      administrator: v.pipe(
        v.array(AdministratorSchema),
        v.description(
          'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
        ),
      ),
      googleAuthenticationSettings: v.pipe(
        GoogleAuthenticationSettingsSchema,
        v.description('Output only. Settings for Google-provided user authentication.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.string(), v.description('The unique ID for the enterprise.')),
      name: v.pipe(
        v.string(),
        v.description('The name of the enterprise, for example, "Example, Inc".'),
      ),
      primaryDomain: v.pipe(
        v.string(),
        v.description('The enterprise\'s primary domain, such as "example.com".'),
      ),
    }),
  ),
  v.description(
    'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
  ),
)

export type Enterprise = v.InferOutput<typeof EnterpriseSchema>

export const EnterpriseAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountEmail: v.pipe(v.string(), v.description('The email address of the service account.')),
    }),
  ),
  v.description(
    'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
  ),
)

export type EnterpriseAccount = v.InferOutput<typeof EnterpriseAccountSchema>

export const EnterprisesListResponseSchema = v.partial(
  v.object({ enterprise: v.pipe(v.array(EnterpriseSchema), v.description('An enterprise.')) }),
)

export type EnterprisesListResponse = v.InferOutput<typeof EnterprisesListResponseSchema>

export const EnterprisesSendTestPushNotificationResponseSchema = v.partial(
  v.object({
    messageId: v.pipe(
      v.string(),
      v.description('The message ID of the test push notification that was sent.'),
    ),
    topicName: v.pipe(
      v.string(),
      v.description(
        "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
      ),
    ),
  }),
)

export type EnterprisesSendTestPushNotificationResponse = v.InferOutput<
  typeof EnterprisesSendTestPushNotificationResponseSchema
>

export const EntitlementSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
        ),
      ),
      reason: v.pipe(
        v.picklist(['free', 'groupLicense', 'userPurchase']),
        v.description(
          'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
        ),
      ),
    }),
  ),
  v.description(
    "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
  ),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const EntitlementsListResponseSchema = v.partial(
  v.object({
    entitlement: v.pipe(
      v.array(EntitlementSchema),
      v.description(
        'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
      ),
    ),
  }),
)

export type EntitlementsListResponse = v.InferOutput<typeof EntitlementsListResponseSchema>

export const GroupLicenseSchema = v.pipe(
  v.partial(
    v.object({
      acquisitionKind: v.pipe(
        v.picklist(['free', 'bulkPurchase']),
        v.description(
          'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
        ),
      ),
      approval: v.pipe(
        v.picklist(['approved', 'unapproved']),
        v.description(
          'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
        ),
      ),
      numProvisioned: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
        ),
      ),
      numPurchased: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
        ),
      ),
      permissions: v.pipe(
        v.picklist(['currentApproved', 'needsReapproval', 'allCurrentAndFutureApproved']),
        v.description(
          'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
        ),
      ),
    }),
  ),
  v.description(
    'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
  ),
)

export type GroupLicense = v.InferOutput<typeof GroupLicenseSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      accountIdentifier: v.pipe(
        v.string(),
        v.description(
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
        ),
      ),
      accountType: v.pipe(
        v.picklist(['deviceAccount', 'userAccount']),
        v.description(
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
        ),
      ),
      id: v.pipe(v.string(), v.description('The unique ID for the user.')),
      managementType: v.pipe(
        v.picklist(['googleManaged', 'emmManaged']),
        v.description(
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
        ),
      ),
      primaryEmail: v.pipe(
        v.string(),
        v.description(
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
        ),
      ),
    }),
  ),
  v.description(
    'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const GroupLicenseUsersListResponseSchema = v.partial(
  v.object({ user: v.pipe(v.array(UserSchema), v.description('A user of an enterprise.')) }),
)

export type GroupLicenseUsersListResponse = v.InferOutput<
  typeof GroupLicenseUsersListResponseSchema
>

export const GroupLicensesListResponseSchema = v.partial(
  v.object({
    groupLicense: v.pipe(
      v.array(GroupLicenseSchema),
      v.description('A group license for a product approved for use in the enterprise.'),
    ),
  }),
)

export type GroupLicensesListResponse = v.InferOutput<typeof GroupLicensesListResponseSchema>

export const InstallSchema = v.pipe(
  v.partial(
    v.object({
      installState: v.pipe(
        v.picklist(['installed', 'installPending']),
        v.description(
          'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
        ),
      ),
      versionCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
        ),
      ),
    }),
  ),
  v.description(
    'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
  ),
)

export type Install = v.InferOutput<typeof InstallSchema>

export const InstallFailureEventSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('The Android ID of the device. This field will always be present.'),
      ),
      failureDetails: v.pipe(
        v.string(),
        v.description('Additional details on the failure if applicable.'),
      ),
      failureReason: v.pipe(
        v.picklist(['unknown', 'timeout']),
        v.description(
          'The reason for the installation failure. This field will always be present.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user. This field will always be present.'),
      ),
    }),
  ),
  v.description('An event generated when an app installation failed on a device'),
)

export type InstallFailureEvent = v.InferOutput<typeof InstallFailureEventSchema>

export const InstallsListResponseSchema = v.partial(
  v.object({
    install: v.pipe(
      v.array(InstallSchema),
      v.description(
        'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
      ),
    ),
  }),
)

export type InstallsListResponse = v.InferOutput<typeof InstallsListResponseSchema>

export const LocalizedTextSchema = v.pipe(
  v.partial(
    v.object({
      locale: v.pipe(
        v.string(),
        v.description('The BCP47 tag for a locale. (e.g. "en-US", "de").'),
      ),
      text: v.pipe(v.string(), v.description('The text localized in the associated locale.')),
    }),
  ),
  v.description('A localized string with its locale.'),
)

export type LocalizedText = v.InferOutput<typeof LocalizedTextSchema>

export const ManagedConfigurationsForDeviceListResponseSchema = v.partial(
  v.object({
    managedConfigurationForDevice: v.pipe(
      v.array(ManagedConfigurationSchema),
      v.description('A managed configuration for an app on a specific device.'),
    ),
  }),
)

export type ManagedConfigurationsForDeviceListResponse = v.InferOutput<
  typeof ManagedConfigurationsForDeviceListResponseSchema
>

export const ManagedConfigurationsForUserListResponseSchema = v.partial(
  v.object({
    managedConfigurationForUser: v.pipe(
      v.array(ManagedConfigurationSchema),
      v.description('A managed configuration for an app for a specific user.'),
    ),
  }),
)

export type ManagedConfigurationsForUserListResponse = v.InferOutput<
  typeof ManagedConfigurationsForUserListResponseSchema
>

export const ManagedConfigurationsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdatedTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
        ),
      ),
      mcmId: v.pipe(v.string(), v.description('The ID of the managed configurations settings.')),
      name: v.pipe(v.string(), v.description('The name of the managed configurations settings.')),
    }),
  ),
  v.description(
    "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
  ),
)

export type ManagedConfigurationsSettings = v.InferOutput<
  typeof ManagedConfigurationsSettingsSchema
>

export const ManagedConfigurationsSettingsListResponseSchema = v.partial(
  v.object({
    managedConfigurationsSettings: v.pipe(
      v.array(ManagedConfigurationsSettingsSchema),
      v.description(
        'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
      ),
    ),
  }),
)

export type ManagedConfigurationsSettingsListResponse = v.InferOutput<
  typeof ManagedConfigurationsSettingsListResponseSchema
>

export const NewDeviceEventSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('The Android ID of the device. This field will always be present.'),
      ),
      dpcPackageName: v.pipe(v.string(), v.description('Policy app on the device.')),
      managementType: v.pipe(
        v.picklist(['managedDevice', 'managedProfile']),
        v.description(
          'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user. This field will always be present.'),
      ),
    }),
  ),
  v.description('An event generated when a new device is ready to be managed.'),
)

export type NewDeviceEvent = v.InferOutput<typeof NewDeviceEventSchema>

export const NewPermissionsEventSchema = v.pipe(
  v.partial(
    v.object({
      approvedPermissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
        ),
      ),
      requestedPermissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
        ),
      ),
    }),
  ),
  v.description('An event generated when new permissions are added to an app.'),
)

export type NewPermissionsEvent = v.InferOutput<typeof NewPermissionsEventSchema>

export const ProductApprovalEventSchema = v.pipe(
  v.partial(
    v.object({
      approved: v.pipe(
        v.picklist(['unknown', 'approved', 'unapproved']),
        v.description(
          'Whether the product was approved or unapproved. This field will always be present.',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description("An event generated when a product's approval status is changed."),
)

export type ProductApprovalEvent = v.InferOutput<typeof ProductApprovalEventSchema>

export const ProductAvailabilityChangeEventSchema = v.pipe(
  v.partial(
    v.object({
      availabilityStatus: v.pipe(
        v.picklist(['unknown', 'available', 'removed', 'unpublished']),
        v.description('The new state of the product. This field will always be present.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
        ),
      ),
    }),
  ),
  v.description("An event generated whenever a product's availability changes."),
)

export type ProductAvailabilityChangeEvent = v.InferOutput<
  typeof ProductAvailabilityChangeEventSchema
>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      appRestrictionsSchemaChangeEvent: v.pipe(
        AppRestrictionsSchemaChangeEventSchema,
        v.description('Notifications about new app restrictions schema changes.'),
      ),
      appUpdateEvent: v.pipe(
        AppUpdateEventSchema,
        v.description('Notifications about app updates.'),
      ),
      deviceReportUpdateEvent: v.pipe(
        DeviceReportUpdateEventSchema,
        v.description('Notifications about device report updates.'),
      ),
      enterpriseId: v.pipe(
        v.string(),
        v.description(
          'The ID of the enterprise for which the notification is sent. This will always be present.',
        ),
      ),
      installFailureEvent: v.pipe(
        InstallFailureEventSchema,
        v.description('Notifications about an app installation failure.'),
      ),
      newDeviceEvent: v.pipe(
        NewDeviceEventSchema,
        v.description('Notifications about new devices.'),
      ),
      newPermissionsEvent: v.pipe(
        NewPermissionsEventSchema,
        v.description('Notifications about new app permissions.'),
      ),
      notificationType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of the notification.'),
      ),
      productApprovalEvent: v.pipe(
        ProductApprovalEventSchema,
        v.description("Notifications about changes to a product's approval status."),
      ),
      productAvailabilityChangeEvent: v.pipe(
        ProductAvailabilityChangeEventSchema,
        v.description('Notifications about product availability changes.'),
      ),
      timestampMillis: v.pipe(
        v.string(),
        v.description(
          'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
        ),
      ),
    }),
  ),
  v.description('A notification of one event relating to an enterprise.'),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationSetSchema = v.pipe(
  v.partial(
    v.object({
      notification: v.pipe(
        v.array(NotificationSchema),
        v.description('The notifications received, or empty if no notifications are present.'),
      ),
      notificationSetId: v.pipe(
        v.string(),
        v.description(
          'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
        ),
      ),
    }),
  ),
  v.description(
    'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
  ),
)

export type NotificationSet = v.InferOutput<typeof NotificationSetSchema>

export const PageInfoSchema = v.pipe(
  v.partial(
    v.object({
      resultPerPage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
        ),
      ),
      startIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first result returned in the current page.'),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of results available on the backend ! The total number of results in the result set.',
        ),
      ),
    }),
  ),
  v.description(
    'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  ),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'A longer description of the Permissions resource, giving more details of what it affects.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the permission.')),
      permissionId: v.pipe(
        v.string(),
        v.description('An opaque string uniquely identifying the permission.'),
      ),
    }),
  ),
  v.description(
    'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
  ),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const TrackInfoSchema = v.pipe(
  v.partial(
    v.object({
      trackAlias: v.pipe(
        v.string(),
        v.description(
          'A modifiable name for a track. This is the visible name in the play developer console.',
        ),
      ),
      trackId: v.pipe(
        v.string(),
        v.description(
          'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
        ),
      ),
    }),
  ),
  v.description('Id to name association of a track.'),
)

export type TrackInfo = v.InferOutput<typeof TrackInfoSchema>

export const ProductPermissionSchema = v.pipe(
  v.partial(
    v.object({
      permissionId: v.pipe(
        v.string(),
        v.description('An opaque string uniquely identifying the permission.'),
      ),
      state: v.pipe(
        v.picklist(['required', 'accepted']),
        v.description('Whether the permission has been accepted or not.'),
      ),
    }),
  ),
  v.description(
    'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
  ),
)

export type ProductPermission = v.InferOutput<typeof ProductPermissionSchema>

export const ProductSigningCertificateSchema = v.partial(
  v.object({
    certificateHashSha1: v.pipe(
      v.string(),
      v.description(
        'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
      ),
    ),
    certificateHashSha256: v.pipe(
      v.string(),
      v.description('The base64 urlsafe encoded SHA2-256 hash of the certificate.'),
    ),
  }),
)

export type ProductSigningCertificate = v.InferOutput<typeof ProductSigningCertificateSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      appRestrictionsSchema: v.pipe(
        AppRestrictionsSchemaSchema,
        v.description('The app restriction schema'),
      ),
      appTracks: v.pipe(
        v.array(TrackInfoSchema),
        v.description('The tracks visible to the enterprise.'),
      ),
      appVersion: v.pipe(
        v.array(AppVersionSchema),
        v.description('App versions currently available for this product.'),
      ),
      authorName: v.pipe(
        v.string(),
        v.description('The name of the author of the product (for example, the app developer).'),
      ),
      availableCountries: v.pipe(
        v.array(v.string()),
        v.description('The countries which this app is available in.'),
      ),
      availableTracks: v.pipe(
        v.array(v.picklist(['appTrackUnspecified', 'production', 'beta', 'alpha'])),
        v.description('Deprecated, use appTracks instead.'),
      ),
      category: v.pipe(v.string(), v.description('The app category (e.g. RACING, SOCIAL, etc.)')),
      contentRating: v.pipe(
        v.picklist(['ratingUnknown', 'all', 'preTeen', 'teen', 'mature']),
        v.description('The content rating for this app.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('The localized promotional description, if available.'),
      ),
      detailsUrl: v.pipe(
        v.string(),
        v.description('A link to the (consumer) Google Play details page for the product.'),
      ),
      distributionChannel: v.pipe(
        v.picklist(['publicGoogleHosted', 'privateGoogleHosted', 'privateSelfHosted']),
        v.description(
          'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
        ),
      ),
      features: v.pipe(
        v.array(v.picklist(['featureUnknown', 'vpnApp'])),
        v.description('Noteworthy features (if any) of this product.'),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description(
          'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
        ),
      ),
      lastUpdatedTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
        ),
      ),
      minAndroidSdkVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum Android SDK necessary to run the app.'),
      ),
      permissions: v.pipe(
        v.array(ProductPermissionSchema),
        v.description('A list of permissions required by the app.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
        ),
      ),
      productPricing: v.pipe(
        v.picklist(['unknown', 'free', 'freeWithInAppPurchase', 'paid']),
        v.description(
          'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
        ),
      ),
      recentChanges: v.pipe(
        v.string(),
        v.description('A description of the recent changes made to the app.'),
      ),
      requiresContainerApp: v.pipe(v.boolean(), v.description('Deprecated.')),
      screenshotUrls: v.pipe(
        v.array(v.string()),
        v.description('A list of screenshot links representing the app.'),
      ),
      signingCertificate: v.pipe(
        ProductSigningCertificateSchema,
        v.description('The certificate used to sign this product.'),
      ),
      smallIconUrl: v.pipe(
        v.string(),
        v.description(
          'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The name of the product.')),
      workDetailsUrl: v.pipe(
        v.string(),
        v.description(
          'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
        ),
      ),
    }),
  ),
  v.description(
    'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
  ),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.pipe(
        v.array(ProductPermissionSchema),
        v.description('The permissions required by the app.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
        ),
      ),
    }),
  ),
  v.description(
    'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
  ),
)

export type ProductPermissions = v.InferOutput<typeof ProductPermissionsSchema>

export const ProductVisibilitySchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'The product ID to make visible to the user. Required for each item in the productVisibility list.',
        ),
      ),
      trackIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Grants the user visibility to the specified product track(s), identified by trackIds.',
        ),
      ),
      tracks: v.pipe(
        v.array(v.picklist(['appTrackUnspecified', 'production', 'beta', 'alpha'])),
        v.description('Deprecated. Use trackIds instead.'),
      ),
    }),
  ),
  v.description('A product to be made visible to a user.'),
)

export type ProductVisibility = v.InferOutput<typeof ProductVisibilitySchema>

export const ProductSetSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.array(v.string()),
        v.description('The list of product IDs making up the set of products.'),
      ),
      productSetBehavior: v.pipe(
        v.picklist(['unknown', 'whitelist', 'includeAll', 'allApproved']),
        v.description(
          'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
        ),
      ),
      productVisibility: v.pipe(
        v.array(ProductVisibilitySchema),
        v.description(
          "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
        ),
      ),
    }),
  ),
  v.description('A set of products.'),
)

export type ProductSet = v.InferOutput<typeof ProductSetSchema>

export const ProductsApproveRequestSchema = v.partial(
  v.object({
    approvalUrlInfo: v.pipe(
      ApprovalUrlInfoSchema,
      v.description(
        "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
      ),
    ),
    approvedPermissions: v.pipe(
      v.picklist(['currentPermissionsOnly', 'allPermissions']),
      v.description(
        'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
      ),
    ),
  }),
)

export type ProductsApproveRequest = v.InferOutput<typeof ProductsApproveRequestSchema>

export const ProductsGenerateApprovalUrlResponseSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.description(
        'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
      ),
    ),
  }),
)

export type ProductsGenerateApprovalUrlResponse = v.InferOutput<
  typeof ProductsGenerateApprovalUrlResponseSchema
>

export const TokenPaginationSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
        ),
      ),
      previousPageToken: v.string(),
    }),
  ),
  v.description(
    'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  ),
)

export type TokenPagination = v.InferOutput<typeof TokenPaginationSchema>

export const ProductsListResponseSchema = v.partial(
  v.object({
    pageInfo: v.pipe(PageInfoSchema, v.description('General pagination information.')),
    product: v.pipe(
      v.array(ProductSchema),
      v.description(
        'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
      ),
    ),
    tokenPagination: v.pipe(
      TokenPaginationSchema,
      v.description('Pagination information for token pagination.'),
    ),
  }),
)

export type ProductsListResponse = v.InferOutput<typeof ProductsListResponseSchema>

export const ServiceAccountKeySchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
        ),
      ),
      publicData: v.pipe(
        v.string(),
        v.description(
          'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
        ),
      ),
      type: v.pipe(
        v.picklist(['googleCredentials', 'pkcs12']),
        v.description('The file format of the generated key data.'),
      ),
    }),
  ),
  v.description('Credentials that can be used to authenticate as a service account.'),
)

export type ServiceAccountKey = v.InferOutput<typeof ServiceAccountKeySchema>

export const ServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        ServiceAccountKeySchema,
        v.description('Credentials that can be used to authenticate as this ServiceAccount.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The account name of the service account, in the form of an email address. Assigned by the server.',
        ),
      ),
    }),
  ),
  v.description(
    'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
  ),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const ServiceAccountKeysListResponseSchema = v.partial(
  v.object({
    serviceAccountKey: v.pipe(
      v.array(ServiceAccountKeySchema),
      v.description('The service account credentials.'),
    ),
  }),
)

export type ServiceAccountKeysListResponse = v.InferOutput<
  typeof ServiceAccountKeysListResponseSchema
>

export const SignupInfoSchema = v.pipe(
  v.partial(
    v.object({
      completionToken: v.pipe(
        v.string(),
        v.description(
          'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('Deprecated.')),
      url: v.pipe(
        v.string(),
        v.description(
          'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
        ),
      ),
    }),
  ),
  v.description(
    'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
  ),
)

export type SignupInfo = v.InferOutput<typeof SignupInfoSchema>

export const StoreClusterSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
        ),
      ),
      name: v.pipe(
        v.array(LocalizedTextSchema),
        v.description(
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
        ),
      ),
      orderInPage: v.pipe(
        v.string(),
        v.description(
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
        ),
      ),
      productId: v.pipe(
        v.array(v.string()),
        v.description(
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
        ),
      ),
    }),
  ),
  v.description(
    'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
  ),
)

export type StoreCluster = v.InferOutput<typeof StoreClusterSchema>

export const StoreLayoutSchema = v.pipe(
  v.partial(
    v.object({
      homepageId: v.pipe(
        v.string(),
        v.description(
          'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
        ),
      ),
      storeLayoutType: v.pipe(
        v.picklist(['unknown', 'basic', 'custom']),
        v.description(
          'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
        ),
      ),
    }),
  ),
  v.description(
    'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
  ),
)

export type StoreLayout = v.InferOutput<typeof StoreLayoutSchema>

export const StoreLayoutClustersListResponseSchema = v.partial(
  v.object({
    cluster: v.pipe(
      v.array(StoreClusterSchema),
      v.description('A store cluster of an enterprise.'),
    ),
  }),
)

export type StoreLayoutClustersListResponse = v.InferOutput<
  typeof StoreLayoutClustersListResponseSchema
>

export const StorePageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique ID of this page. Assigned by the server. Immutable once assigned.'),
      ),
      link: v.pipe(
        v.array(v.string()),
        v.description(
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
        ),
      ),
      name: v.pipe(
        v.array(LocalizedTextSchema),
        v.description(
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
        ),
      ),
    }),
  ),
  v.description(
    'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
  ),
)

export type StorePage = v.InferOutput<typeof StorePageSchema>

export const StoreLayoutPagesListResponseSchema = v.partial(
  v.object({
    page: v.pipe(v.array(StorePageSchema), v.description('A store page of an enterprise.')),
  }),
)

export type StoreLayoutPagesListResponse = v.InferOutput<typeof StoreLayoutPagesListResponseSchema>

export const UsersListResponseSchema = v.partial(
  v.object({ user: v.pipe(v.array(UserSchema), v.description('A user of an enterprise.')) }),
)

export type UsersListResponse = v.InferOutput<typeof UsersListResponseSchema>

export const WebAppIconSchema = v.pipe(
  v.partial(
    v.object({
      imageData: v.pipe(
        v.string(),
        v.description(
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
        ),
      ),
    }),
  ),
  v.description('Icon for a web app.'),
)

export type WebAppIcon = v.InferOutput<typeof WebAppIconSchema>

export const WebAppSchema = v.pipe(
  v.partial(
    v.object({
      displayMode: v.pipe(
        v.picklist(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen']),
        v.description(
          'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
        ),
      ),
      icons: v.pipe(
        v.array(WebAppIconSchema),
        v.description(
          'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
        ),
      ),
      isPublished: v.pipe(
        v.boolean(),
        v.description('A flag whether the app has been published to the Play store yet.'),
      ),
      startUrl: v.pipe(
        v.string(),
        v.description(
          'The start URL, i.e. the URL that should load when the user opens the application.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
        ),
      ),
      versionCode: v.pipe(
        v.string(),
        v.description(
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
        ),
      ),
      webAppId: v.pipe(
        v.string(),
        v.description(
          'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
        ),
      ),
    }),
  ),
  v.description(
    "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
  ),
)

export type WebApp = v.InferOutput<typeof WebAppSchema>

export const WebAppsListResponseSchema = v.partial(
  v.object({
    webApp: v.pipe(v.array(WebAppSchema), v.description('The manifest describing a web app.')),
  }),
)

export type WebAppsListResponse = v.InferOutput<typeof WebAppsListResponseSchema>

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
        'https://www.googleapis.com/auth/androidenterprise': 'Manage corporate Android devices',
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
        'https://www.googleapis.com/auth/androidenterprise': 'Manage corporate Android devices',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAndroidenterpriseV1EnterprisesHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    domain: v.string(),
  }),
  response: EnterprisesListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler = defineHandler({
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
      notificationSetId: v.string(),
    }),
  ),
})

export const postAndroidenterpriseV1EnterprisesCompleteSignupHandler = defineHandler({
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
      completionToken: v.string(),
      enterpriseToken: v.string(),
    }),
  ),
  response: EnterpriseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnrollHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    token: v.string(),
  }),
  json: EnterpriseSchema,
  response: EnterpriseSchema,
})

export const postAndroidenterpriseV1EnterprisesPullNotificationSetHandler = defineHandler({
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
      requestMode: v.picklist(['waitForNotifications', 'returnImmediately']),
    }),
  ),
  response: NotificationSetSchema,
})

export const postAndroidenterpriseV1EnterprisesSignupUrlHandler = defineHandler({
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
      callbackUrl: v.string(),
    }),
  ),
  response: SignupInfoSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  response: EnterpriseSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: EnterpriseAccountSchema,
  response: EnterpriseAccountSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string() }),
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
        deviceType: v.picklist(['unknown', 'dedicatedDevice', 'knowledgeWorker']),
      }),
    ),
    response: CreateEnrollmentTokenResponseSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: AdministratorWebTokenSpecSchema,
  response: AdministratorWebTokenSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  response: GroupLicensesListResponseSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), groupLicenseId: v.string() }),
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
    response: GroupLicenseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), groupLicenseId: v.string() }),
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
    response: GroupLicenseUsersListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
      approved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      query: v.string(),
      token: v.string(),
    }),
  ),
  response: ProductsListResponseSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
      language: v.string(),
    }),
  ),
  response: ProductSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
        language: v.string(),
      }),
    ),
    response: AppRestrictionsSchemaSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
    json: ProductsApproveRequestSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
      }),
    ),
    response: ProductsGenerateApprovalUrlResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
    response: ManagedConfigurationsSettingsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
    response: ProductPermissionsSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), productId: v.string() }),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string() }),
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
    response: EnterprisesSendTestPushNotificationResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
      keyType: v.picklist(['googleCredentials', 'pkcs12']),
    }),
  ),
  response: ServiceAccountSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler = defineHandler(
  {
    param: v.object({ enterpriseId: v.string() }),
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
    response: ServiceAccountKeysListResponseSchema,
  },
)

export const postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string() }),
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
    json: ServiceAccountKeySchema,
    response: ServiceAccountKeySchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), keyId: v.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  response: StoreLayoutSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: StoreLayoutSchema,
  response: StoreLayoutSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  response: StoreLayoutPagesListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: StorePageSchema,
  response: StorePageSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string() }),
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
    response: StorePageSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string() }),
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
    json: StorePageSchema,
    response: StorePageSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string() }),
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
    response: StoreLayoutClustersListResponseSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string() }),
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
    json: StoreClusterSchema,
    response: StoreClusterSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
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
    response: StoreClusterSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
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
    json: StoreClusterSchema,
    response: StoreClusterSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), pageId: v.string(), clusterId: v.string() }),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    email: v.string(),
  }),
  response: UsersListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
  response: UserSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    response: AuthenticationTokenSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    response: ProductSetSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    json: ProductSetSchema,
    response: ProductSetSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler = defineHandler(
  {
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    response: DevicesListResponseSchema,
  },
)

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
    response: DeviceSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
        updateMask: v.string(),
      }),
    ),
    json: DeviceSchema,
    response: DeviceSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
    response: InstallsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      installId: v.string(),
    }),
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
    response: InstallSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      installId: v.string(),
    }),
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
    json: InstallSchema,
    response: InstallSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      installId: v.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
    response: ManagedConfigurationsForDeviceListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      managedConfigurationForDeviceId: v.string(),
    }),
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
    response: ManagedConfigurationSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      managedConfigurationForDeviceId: v.string(),
    }),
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
    json: ManagedConfigurationSchema,
    response: ManagedConfigurationSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      managedConfigurationForDeviceId: v.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
    response: DeviceStateSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), deviceId: v.string() }),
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
    json: DeviceStateSchema,
    response: DeviceStateSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    response: EntitlementsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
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
    response: EntitlementSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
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
        install: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: EntitlementSchema,
    response: EntitlementSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string(), entitlementId: v.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler =
  defineHandler({
    param: v.object({ enterpriseId: v.string(), userId: v.string() }),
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
    response: ManagedConfigurationsForUserListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      managedConfigurationForUserId: v.string(),
    }),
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
    response: ManagedConfigurationSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      managedConfigurationForUserId: v.string(),
    }),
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
    json: ManagedConfigurationSchema,
    response: ManagedConfigurationSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      managedConfigurationForUserId: v.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  response: WebAppsListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: v.object({ enterpriseId: v.string() }),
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), webAppId: v.string() }),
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
  response: WebAppSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: v.object({ enterpriseId: v.string(), webAppId: v.string() }),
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler(
  {
    param: v.object({ enterpriseId: v.string(), webAppId: v.string() }),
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
  },
)

export const getAndroidenterpriseV1PermissionsPermissionIdHandler = defineHandler({
  param: v.object({ permissionId: v.string() }),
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
      language: v.string(),
    }),
  ),
  response: PermissionSchema,
})
