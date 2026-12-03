import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdministratorSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: "The admin's email address." })),
}).annotate({
  description:
    'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
})

export type Administrator = Schema.Schema.Type<typeof AdministratorSchema>

export const AdministratorWebTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque token to be passed to the Play front-end to generate an iframe.',
    }),
  ),
}).annotate({ description: 'A token authorizing an admin to access an iframe.' })

export type AdministratorWebToken = Schema.Schema.Type<typeof AdministratorWebTokenSchema>

export const AdministratorWebTokenSpecManagedConfigurationsSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Managed Configuration page is displayed. Default is true.',
    }),
  ),
})

export type AdministratorWebTokenSpecManagedConfigurations = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecManagedConfigurationsSchema
>

export const AdministratorWebTokenSpecPlaySearchSchema = Schema.Struct({
  approveApps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow access to the iframe in approve mode. Default is false.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the managed Play Search apps page is displayed. Default is true.',
    }),
  ),
})

export type AdministratorWebTokenSpecPlaySearch = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecPlaySearchSchema
>

export const AdministratorWebTokenSpecPrivateAppsSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Private Apps page is displayed. Default is true.',
    }),
  ),
})

export type AdministratorWebTokenSpecPrivateApps = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecPrivateAppsSchema
>

export const AdministratorWebTokenSpecStoreBuilderSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Organize apps page is displayed. Default is true.',
    }),
  ),
})

export type AdministratorWebTokenSpecStoreBuilder = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecStoreBuilderSchema
>

export const AdministratorWebTokenSpecWebAppsSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Web Apps page is displayed. Default is true.',
    }),
  ),
})

export type AdministratorWebTokenSpecWebApps = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecWebAppsSchema
>

export const AdministratorWebTokenSpecZeroTouchSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
    }),
  ),
})

export type AdministratorWebTokenSpecZeroTouch = Schema.Schema.Type<
  typeof AdministratorWebTokenSpecZeroTouchSchema
>

export const AdministratorWebTokenSpecSchema = Schema.Struct({
  managedConfigurations: Schema.optionalKey(
    AdministratorWebTokenSpecManagedConfigurationsSchema.annotate({
      description: 'Options for displaying the Managed Configuration page.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
    }),
  ),
  permission: Schema.optionalKey(
    Schema.Array(Schema.Literals(['unknown', 'approveApps', 'manageMcm'])).annotate({
      description: 'Deprecated. Use PlaySearch.approveApps.',
    }),
  ),
  playSearch: Schema.optionalKey(
    AdministratorWebTokenSpecPlaySearchSchema.annotate({
      description: 'Options for displaying the managed Play Search apps page.',
    }),
  ),
  privateApps: Schema.optionalKey(
    AdministratorWebTokenSpecPrivateAppsSchema.annotate({
      description: 'Options for displaying the Private Apps page.',
    }),
  ),
  storeBuilder: Schema.optionalKey(
    AdministratorWebTokenSpecStoreBuilderSchema.annotate({
      description: 'Options for displaying the Organize apps page.',
    }),
  ),
  webApps: Schema.optionalKey(
    AdministratorWebTokenSpecWebAppsSchema.annotate({
      description: 'Options for displaying the Web Apps page.',
    }),
  ),
  zeroTouch: Schema.optionalKey(
    AdministratorWebTokenSpecZeroTouchSchema.annotate({
      description: 'Options for displaying the Zero Touch page.',
    }),
  ),
}).annotate({
  description:
    'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
})

export type AdministratorWebTokenSpec = Schema.Schema.Type<typeof AdministratorWebTokenSpecSchema>

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'bool',
      'string',
      'integer',
      'choice',
      'multiselect',
      'hidden',
      'bundle',
      'bundleArray',
    ]).annotate({ description: 'The type of the value being provided.' }),
  ),
  valueBool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The boolean value - this will only be present if type is bool.',
    }),
  ),
  valueInteger: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The integer value - this will only be present if type is integer.',
    }),
  ),
  valueMultiselect: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of string values - this will only be present if type is multiselect.',
    }),
  ),
  valueString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string value - this will be present for types string, choice and hidden.',
    }),
  ),
}).annotate({ description: 'A typed value for the restriction.' })

export type AppRestrictionsSchemaRestrictionRestrictionValue = Schema.Schema.Type<
  typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema
>

type AppRestrictionsSchemaRestrictionType = {
  defaultValue?: Schema.Schema.Type<typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema>
  description?: string
  entry?: readonly string[]
  entryValue?: readonly string[]
  key?: string
  nestedRestriction?: readonly AppRestrictionsSchemaRestrictionType[]
  restrictionType?:
    | 'bool'
    | 'string'
    | 'integer'
    | 'choice'
    | 'multiselect'
    | 'hidden'
    | 'bundle'
    | 'bundleArray'
  title?: string
}

export const AppRestrictionsSchemaRestrictionSchema: Schema.Codec<
  AppRestrictionsSchemaRestrictionType,
  unknown
> = Schema.Struct({
  defaultValue: Schema.optionalKey(
    AppRestrictionsSchemaRestrictionRestrictionValueSchema.annotate({
      description:
        'The default value of the restriction. bundle and bundleArray restrictions never have a default value.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A longer description of the restriction, giving more detail of what it affects.',
    }),
  ),
  entry: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
    }),
  ),
  entryValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
    }),
  ),
  nestedRestriction: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => AppRestrictionsSchemaRestrictionSchema)).annotate({
      description:
        'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
    }),
  ),
  restrictionType: Schema.optionalKey(
    Schema.Literals([
      'bool',
      'string',
      'integer',
      'choice',
      'multiselect',
      'hidden',
      'bundle',
      'bundleArray',
    ]).annotate({ description: 'The type of the restriction.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the restriction.' }),
  ),
}).annotate({
  description:
    'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
})

export type AppRestrictionsSchemaRestriction = Schema.Schema.Type<
  typeof AppRestrictionsSchemaRestrictionSchema
>

export const AppRestrictionsSchemaSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  restrictions: Schema.optionalKey(
    Schema.Array(AppRestrictionsSchemaRestrictionSchema).annotate({
      description: 'The set of restrictions that make up this schema.',
    }),
  ),
}).annotate({
  description:
    'Represents the list of app restrictions available to be pre-configured for the product.',
})

export type AppRestrictionsSchema = Schema.Schema.Type<typeof AppRestrictionsSchemaSchema>

export const AppRestrictionsSchemaChangeEventSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
    }),
  ),
}).annotate({
  description:
    'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
})

export type AppRestrictionsSchemaChangeEvent = Schema.Schema.Type<
  typeof AppRestrictionsSchemaChangeEventSchema
>

export const KeyedAppStateSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['severityUnknown', 'severityInfo', 'severityError']).annotate({
      description: 'Severity of the app state. This field will always be present.',
    }),
  ),
  stateTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
    }),
  ),
}).annotate({
  description:
    'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
})

export type KeyedAppState = Schema.Schema.Type<typeof KeyedAppStateSchema>

export const AppStateSchema = Schema.Struct({
  keyedAppState: Schema.optionalKey(
    Schema.Array(KeyedAppStateSchema).annotate({
      description: 'List of keyed app states. This field will always be present.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package name of the app. This field will always be present.',
    }),
  ),
}).annotate({ description: 'List of states set by the app.' })

export type AppState = Schema.Schema.Type<typeof AppStateSchema>

export const AppUpdateEventSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
    }),
  ),
}).annotate({
  description:
    'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
})

export type AppUpdateEvent = Schema.Schema.Type<typeof AppUpdateEventSchema>

export const AppVersionSchema = Schema.Struct({
  isProduction: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this version is a production APK.' }),
  ),
  track: Schema.optionalKey(
    Schema.Literals(['appTrackUnspecified', 'production', 'beta', 'alpha']).annotate({
      description: 'Deprecated, use trackId instead.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Unique increasing identifier for the app version.',
    }),
  ),
  versionString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
    }),
  ),
}).annotate({ description: 'This represents a single version of the app.' })

export type AppVersion = Schema.Schema.Type<typeof AppVersionSchema>

export const ApprovalUrlInfoSchema = Schema.Struct({
  approvalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
    }),
  ),
}).annotate({ description: 'Information on an approval URL.' })

export type ApprovalUrlInfo = Schema.Schema.Type<typeof ApprovalUrlInfoSchema>

export const AuthenticationTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
    }),
  ),
}).annotate({
  description:
    "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
})

export type AuthenticationToken = Schema.Schema.Type<typeof AuthenticationTokenSchema>

export const AutoInstallConstraintSchema = Schema.Struct({
  chargingStateConstraint: Schema.optionalKey(
    Schema.Literals([
      'chargingStateConstraintUnspecified',
      'chargingNotRequired',
      'chargingRequired',
    ]).annotate({ description: 'Charging state constraint.' }),
  ),
  deviceIdleStateConstraint: Schema.optionalKey(
    Schema.Literals([
      'deviceIdleStateConstraintUnspecified',
      'deviceIdleNotRequired',
      'deviceIdleRequired',
    ]).annotate({ description: 'Device idle state constraint.' }),
  ),
  networkTypeConstraint: Schema.optionalKey(
    Schema.Literals([
      'networkTypeConstraintUnspecified',
      'anyNetwork',
      'unmeteredNetwork',
    ]).annotate({ description: 'Network type constraint.' }),
  ),
}).annotate({
  description:
    'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
})

export type AutoInstallConstraint = Schema.Schema.Type<typeof AutoInstallConstraintSchema>

export const AutoInstallPolicySchema = Schema.Struct({
  autoInstallConstraint: Schema.optionalKey(
    Schema.Array(AutoInstallConstraintSchema).annotate({
      description:
        'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
    }),
  ),
  autoInstallMode: Schema.optionalKey(
    Schema.Literals([
      'autoInstallModeUnspecified',
      'doNotAutoInstall',
      'autoInstallOnce',
      'forceAutoInstall',
    ]).annotate({ description: 'The auto-install mode. If unset defaults to "doNotAutoInstall".' }),
  ),
  autoInstallPriority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The priority of the install, as an unsigned integer. A lower number means higher priority.',
    }),
  ),
  minimumVersionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
    }),
  ),
})

export type AutoInstallPolicy = Schema.Schema.Type<typeof AutoInstallPolicySchema>

export const VariableSetSchema = Schema.Struct({
  placeholder: Schema.optionalKey(
    Schema.String.annotate({ description: 'The placeholder string; defined by EMM.' }),
  ),
  userValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the placeholder, specific to the user.' }),
  ),
}).annotate({
  description:
    "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
})

export type VariableSet = Schema.Schema.Type<typeof VariableSetSchema>

export const ConfigurationVariablesSchema = Schema.Struct({
  mcmId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managed configurations settings.' }),
  ),
  variableSet: Schema.optionalKey(
    Schema.Array(VariableSetSchema).annotate({
      description: 'The variable set that is attributed to the user.',
    }),
  ),
}).annotate({
  description:
    'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
})

export type ConfigurationVariables = Schema.Schema.Type<typeof ConfigurationVariablesSchema>

export const CreateEnrollmentTokenResponseSchema = Schema.Struct({
  enrollmentToken: Schema.optionalKey(Schema.String.annotate({ description: 'Enrollment token.' })),
}).annotate({ description: 'Response message for create enrollment token.' })

export type CreateEnrollmentTokenResponse = Schema.Schema.Type<
  typeof CreateEnrollmentTokenResponseSchema
>

export const MaintenanceWindowSchema = Schema.Struct({
  durationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
    }),
  ),
  startTimeAfterMidnightMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
    }),
  ),
}).annotate({
  description:
    'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
})

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const EnterpriseAuthenticationAppLinkConfigSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'An authentication url.' })),
}).annotate({
  description:
    'An authentication URL configuration for the authenticator app of an identity provider.',
})

export type EnterpriseAuthenticationAppLinkConfig = Schema.Schema.Type<
  typeof EnterpriseAuthenticationAppLinkConfigSchema
>

type ManagedPropertyType = {
  key?: string
  valueBool?: boolean
  valueBundle?: Schema.Schema.Type<typeof ManagedPropertyBundleSchema>
  valueBundleArray?: readonly Schema.Schema.Type<typeof ManagedPropertyBundleSchema>[]
  valueInteger?: number
  valueString?: string
  valueStringArray?: readonly string[]
}

export const ManagedPropertySchema: Schema.Codec<ManagedPropertyType, unknown> = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique key that identifies the property.' }),
  ),
  valueBool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The boolean value - this will only be present if type of the property is bool.',
    }),
  ),
  valueBundle: Schema.optionalKey(
    Schema.suspend(() => ManagedPropertyBundleSchema).annotate({
      description:
        'The bundle of managed properties - this will only be present if type of the property is bundle.',
    }),
  ),
  valueBundleArray: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ManagedPropertyBundleSchema)).annotate({
      description:
        'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
    }),
  ),
  valueInteger: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The integer value - this will only be present if type of the property is integer.',
    }),
  ),
  valueString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string value - this will only be present if type of the property is string, choice or hidden.',
    }),
  ),
  valueStringArray: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of string values - this will only be present if type of the property is multiselect.',
    }),
  ),
}).annotate({
  description:
    "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
})

export type ManagedProperty = Schema.Schema.Type<typeof ManagedPropertySchema>

type ManagedPropertyBundleType = {
  managedProperty?: readonly Schema.Schema.Type<typeof ManagedPropertySchema>[]
}

export const ManagedPropertyBundleSchema: Schema.Codec<ManagedPropertyBundleType, unknown> =
  Schema.Struct({
    managedProperty: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ManagedPropertySchema)).annotate({
        description: 'The list of managed properties.',
      }),
    ),
  }).annotate({ description: 'A bundle of managed properties.' })

export type ManagedPropertyBundle = Schema.Schema.Type<typeof ManagedPropertyBundleSchema>

export const ManagedConfigurationSchema = Schema.Struct({
  configurationVariables: Schema.optionalKey(
    ConfigurationVariablesSchema.annotate({
      description:
        'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  managedProperty: Schema.optionalKey(
    Schema.Array(ManagedPropertySchema).annotate({
      description: 'The set of managed properties for this configuration.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
    }),
  ),
}).annotate({
  description:
    "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
})

export type ManagedConfiguration = Schema.Schema.Type<typeof ManagedConfigurationSchema>

export const ProductPolicySchema = Schema.Struct({
  autoInstallPolicy: Schema.optionalKey(
    AutoInstallPolicySchema.annotate({ description: 'The auto-install policy for the product.' }),
  ),
  autoUpdateMode: Schema.optionalKey(
    Schema.Literals([
      'autoUpdateModeUnspecified',
      'autoUpdateDefault',
      'autoUpdatePostponed',
      'autoUpdateHighPriority',
    ]).annotate({ description: 'The auto-update mode for the product.' }),
  ),
  enterpriseAuthenticationAppLinkConfigs: Schema.optionalKey(
    Schema.Array(EnterpriseAuthenticationAppLinkConfigSchema).annotate({
      description:
        "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
    }),
  ),
  managedConfiguration: Schema.optionalKey(
    ManagedConfigurationSchema.annotate({
      description: 'The managed configuration for the product.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product. For example, "app:com.google.android.gm".',
    }),
  ),
  trackIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(Schema.Literals(['appTrackUnspecified', 'production', 'beta', 'alpha'])).annotate({
      description: 'Deprecated. Use trackIds instead.',
    }),
  ),
}).annotate({ description: 'The policy for a product.' })

export type ProductPolicy = Schema.Schema.Type<typeof ProductPolicySchema>

export const PolicySchema = Schema.Struct({
  autoUpdatePolicy: Schema.optionalKey(
    Schema.Literals([
      'autoUpdatePolicyUnspecified',
      'choiceToTheUser',
      'never',
      'wifiOnly',
      'always',
    ]).annotate({
      description:
        'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
    }),
  ),
  deviceReportPolicy: Schema.optionalKey(
    Schema.Literals([
      'deviceReportPolicyUnspecified',
      'deviceReportDisabled',
      'deviceReportEnabled',
    ]).annotate({
      description:
        'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
    }),
  ),
  maintenanceWindow: Schema.optionalKey(
    MaintenanceWindowSchema.annotate({
      description:
        'The maintenance window defining when apps running in the foreground should be updated.',
    }),
  ),
  productAvailabilityPolicy: Schema.optionalKey(
    Schema.Literals(['productAvailabilityPolicyUnspecified', 'whitelist', 'all']).annotate({
      description:
        'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
    }),
  ),
  productPolicy: Schema.optionalKey(
    Schema.Array(ProductPolicySchema).annotate({
      description:
        'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
    }),
  ),
}).annotate({ description: 'The device policy for a given managed device.' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const DeviceReportSchema = Schema.Struct({
  appState: Schema.optionalKey(
    Schema.Array(AppStateSchema).annotate({
      description:
        "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
    }),
  ),
  lastUpdatedTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
    }),
  ),
}).annotate({
  description: 'Device report updated with the latest app states for managed apps on the device.',
})

export type DeviceReport = Schema.Schema.Type<typeof DeviceReportSchema>

export const DeviceSchema = Schema.Struct({
  androidId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
    }),
  ),
  device: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
    }),
  ),
  latestBuildFingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The build fingerprint of the device if known.' }),
  ),
  maker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
    }),
  ),
  managementType: Schema.optionalKey(
    Schema.Literals([
      'managedDevice',
      'managedProfile',
      'containerApp',
      'unmanagedProfile',
    ]).annotate({
      description:
        'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The model name of the device. This comes from android.os.Build.MODEL.',
    }),
  ),
  policy: Schema.optionalKey(
    PolicySchema.annotate({ description: 'The policy enforced on the device.' }),
  ),
  product: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product name of the device. This comes from android.os.Build.PRODUCT.',
    }),
  ),
  report: Schema.optionalKey(
    DeviceReportSchema.annotate({
      description: 'The device report updated with the latest app states.',
    }),
  ),
  retailBrand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'API compatibility version.' }),
  ),
}).annotate({
  description:
    'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceReportUpdateEventSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Android ID of the device. This field will always be present.',
    }),
  ),
  report: Schema.optionalKey(
    DeviceReportSchema.annotate({
      description:
        'The device report updated with the latest app states. This field will always be present.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user. This field will always be present.',
    }),
  ),
}).annotate({ description: 'An event generated when an updated device report is available.' })

export type DeviceReportUpdateEvent = Schema.Schema.Type<typeof DeviceReportUpdateEventSchema>

export const DeviceStateSchema = Schema.Struct({
  accountState: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
    }),
  ),
}).annotate({
  description:
    "The state of a user's device, as accessed by the getState and setState methods on device resources.",
})

export type DeviceState = Schema.Schema.Type<typeof DeviceStateSchema>

export const DevicesListResponseSchema = Schema.Struct({
  device: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: 'A managed device.' }),
  ),
})

export type DevicesListResponse = Schema.Schema.Type<typeof DevicesListResponseSchema>

export const GoogleAuthenticationSettingsSchema = Schema.Struct({
  dedicatedDevicesAllowed: Schema.optionalKey(
    Schema.Literals(['dedicatedDevicesAllowedUnspecified', 'disallowed', 'allowed']).annotate({
      description: 'Whether dedicated devices are allowed.',
    }),
  ),
  googleAuthenticationRequired: Schema.optionalKey(
    Schema.Literals([
      'googleAuthenticationRequiredUnspecified',
      'notRequired',
      'required',
    ]).annotate({ description: 'Whether Google authentication is required.' }),
  ),
}).annotate({ description: 'Contains settings for Google-provided user authentication.' })

export type GoogleAuthenticationSettings = Schema.Schema.Type<
  typeof GoogleAuthenticationSettingsSchema
>

export const EnterpriseSchema = Schema.Struct({
  administrator: Schema.optionalKey(
    Schema.Array(AdministratorSchema).annotate({
      description:
        'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
    }),
  ),
  googleAuthenticationSettings: Schema.optionalKey(
    GoogleAuthenticationSettingsSchema.annotate({
      description: 'Output only. Settings for Google-provided user authentication.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for the enterprise.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the enterprise, for example, "Example, Inc".',
    }),
  ),
  primaryDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The enterprise\'s primary domain, such as "example.com".',
    }),
  ),
}).annotate({
  description:
    'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
})

export type Enterprise = Schema.Schema.Type<typeof EnterpriseSchema>

export const EnterpriseAccountSchema = Schema.Struct({
  accountEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the service account.' }),
  ),
}).annotate({
  description:
    'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
})

export type EnterpriseAccount = Schema.Schema.Type<typeof EnterpriseAccountSchema>

export const EnterprisesListResponseSchema = Schema.Struct({
  enterprise: Schema.optionalKey(
    Schema.Array(EnterpriseSchema).annotate({ description: 'An enterprise.' }),
  ),
})

export type EnterprisesListResponse = Schema.Schema.Type<typeof EnterprisesListResponseSchema>

export const EnterprisesSendTestPushNotificationResponseSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message ID of the test push notification that was sent.',
    }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
    }),
  ),
})

export type EnterprisesSendTestPushNotificationResponse = Schema.Schema.Type<
  typeof EnterprisesSendTestPushNotificationResponseSchema
>

export const EntitlementSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals(['free', 'groupLicense', 'userPurchase']).annotate({
      description:
        'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
    }),
  ),
}).annotate({
  description:
    "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
})

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

export const EntitlementsListResponseSchema = Schema.Struct({
  entitlement: Schema.optionalKey(
    Schema.Array(EntitlementSchema).annotate({
      description:
        'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
    }),
  ),
})

export type EntitlementsListResponse = Schema.Schema.Type<typeof EntitlementsListResponseSchema>

export const GroupLicenseSchema = Schema.Struct({
  acquisitionKind: Schema.optionalKey(
    Schema.Literals(['free', 'bulkPurchase']).annotate({
      description:
        'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
    }),
  ),
  approval: Schema.optionalKey(
    Schema.Literals(['approved', 'unapproved']).annotate({
      description:
        'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
    }),
  ),
  numProvisioned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
    }),
  ),
  numPurchased: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Literals(['currentApproved', 'needsReapproval', 'allCurrentAndFutureApproved']).annotate(
      {
        description:
          'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
      },
    ),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
    }),
  ),
}).annotate({
  description:
    'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
})

export type GroupLicense = Schema.Schema.Type<typeof GroupLicenseSchema>

export const UserSchema = Schema.Struct({
  accountIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.Literals(['deviceAccount', 'userAccount']).annotate({
      description:
        'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique ID for the user.' })),
  managementType: Schema.optionalKey(
    Schema.Literals(['googleManaged', 'emmManaged']).annotate({
      description:
        'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
    }),
  ),
}).annotate({
  description:
    'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const GroupLicenseUsersListResponseSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'A user of an enterprise.' }),
  ),
})

export type GroupLicenseUsersListResponse = Schema.Schema.Type<
  typeof GroupLicenseUsersListResponseSchema
>

export const GroupLicensesListResponseSchema = Schema.Struct({
  groupLicense: Schema.optionalKey(
    Schema.Array(GroupLicenseSchema).annotate({
      description: 'A group license for a product approved for use in the enterprise.',
    }),
  ),
})

export type GroupLicensesListResponse = Schema.Schema.Type<typeof GroupLicensesListResponseSchema>

export const InstallSchema = Schema.Struct({
  installState: Schema.optionalKey(
    Schema.Literals(['installed', 'installPending']).annotate({
      description:
        'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
    }),
  ),
}).annotate({
  description:
    'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
})

export type Install = Schema.Schema.Type<typeof InstallSchema>

export const InstallFailureEventSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Android ID of the device. This field will always be present.',
    }),
  ),
  failureDetails: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional details on the failure if applicable.' }),
  ),
  failureReason: Schema.optionalKey(
    Schema.Literals(['unknown', 'timeout']).annotate({
      description: 'The reason for the installation failure. This field will always be present.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user. This field will always be present.',
    }),
  ),
}).annotate({ description: 'An event generated when an app installation failed on a device' })

export type InstallFailureEvent = Schema.Schema.Type<typeof InstallFailureEventSchema>

export const InstallsListResponseSchema = Schema.Struct({
  install: Schema.optionalKey(
    Schema.Array(InstallSchema).annotate({
      description:
        'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
    }),
  ),
})

export type InstallsListResponse = Schema.Schema.Type<typeof InstallsListResponseSchema>

export const LocalizedTextSchema = Schema.Struct({
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP47 tag for a locale. (e.g. "en-US", "de").' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text localized in the associated locale.' }),
  ),
}).annotate({ description: 'A localized string with its locale.' })

export type LocalizedText = Schema.Schema.Type<typeof LocalizedTextSchema>

export const ManagedConfigurationsForDeviceListResponseSchema = Schema.Struct({
  managedConfigurationForDevice: Schema.optionalKey(
    Schema.Array(ManagedConfigurationSchema).annotate({
      description: 'A managed configuration for an app on a specific device.',
    }),
  ),
})

export type ManagedConfigurationsForDeviceListResponse = Schema.Schema.Type<
  typeof ManagedConfigurationsForDeviceListResponseSchema
>

export const ManagedConfigurationsForUserListResponseSchema = Schema.Struct({
  managedConfigurationForUser: Schema.optionalKey(
    Schema.Array(ManagedConfigurationSchema).annotate({
      description: 'A managed configuration for an app for a specific user.',
    }),
  ),
})

export type ManagedConfigurationsForUserListResponse = Schema.Schema.Type<
  typeof ManagedConfigurationsForUserListResponseSchema
>

export const ManagedConfigurationsSettingsSchema = Schema.Struct({
  lastUpdatedTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
    }),
  ),
  mcmId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managed configurations settings.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the managed configurations settings.' }),
  ),
}).annotate({
  description:
    "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
})

export type ManagedConfigurationsSettings = Schema.Schema.Type<
  typeof ManagedConfigurationsSettingsSchema
>

export const ManagedConfigurationsSettingsListResponseSchema = Schema.Struct({
  managedConfigurationsSettings: Schema.optionalKey(
    Schema.Array(ManagedConfigurationsSettingsSchema).annotate({
      description:
        'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
    }),
  ),
})

export type ManagedConfigurationsSettingsListResponse = Schema.Schema.Type<
  typeof ManagedConfigurationsSettingsListResponseSchema
>

export const NewDeviceEventSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Android ID of the device. This field will always be present.',
    }),
  ),
  dpcPackageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Policy app on the device.' }),
  ),
  managementType: Schema.optionalKey(
    Schema.Literals(['managedDevice', 'managedProfile']).annotate({
      description:
        'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user. This field will always be present.',
    }),
  ),
}).annotate({ description: 'An event generated when a new device is ready to be managed.' })

export type NewDeviceEvent = Schema.Schema.Type<typeof NewDeviceEventSchema>

export const NewPermissionsEventSchema = Schema.Struct({
  approvedPermissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
    }),
  ),
  requestedPermissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
    }),
  ),
}).annotate({ description: 'An event generated when new permissions are added to an app.' })

export type NewPermissionsEvent = Schema.Schema.Type<typeof NewPermissionsEventSchema>

export const ProductApprovalEventSchema = Schema.Struct({
  approved: Schema.optionalKey(
    Schema.Literals(['unknown', 'approved', 'unapproved']).annotate({
      description:
        'Whether the product was approved or unapproved. This field will always be present.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
    }),
  ),
}).annotate({ description: "An event generated when a product's approval status is changed." })

export type ProductApprovalEvent = Schema.Schema.Type<typeof ProductApprovalEventSchema>

export const ProductAvailabilityChangeEventSchema = Schema.Struct({
  availabilityStatus: Schema.optionalKey(
    Schema.Literals(['unknown', 'available', 'removed', 'unpublished']).annotate({
      description: 'The new state of the product. This field will always be present.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
    }),
  ),
}).annotate({ description: "An event generated whenever a product's availability changes." })

export type ProductAvailabilityChangeEvent = Schema.Schema.Type<
  typeof ProductAvailabilityChangeEventSchema
>

export const NotificationSchema = Schema.Struct({
  appRestrictionsSchemaChangeEvent: Schema.optionalKey(
    AppRestrictionsSchemaChangeEventSchema.annotate({
      description: 'Notifications about new app restrictions schema changes.',
    }),
  ),
  appUpdateEvent: Schema.optionalKey(
    AppUpdateEventSchema.annotate({ description: 'Notifications about app updates.' }),
  ),
  deviceReportUpdateEvent: Schema.optionalKey(
    DeviceReportUpdateEventSchema.annotate({
      description: 'Notifications about device report updates.',
    }),
  ),
  enterpriseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the enterprise for which the notification is sent. This will always be present.',
    }),
  ),
  installFailureEvent: Schema.optionalKey(
    InstallFailureEventSchema.annotate({
      description: 'Notifications about an app installation failure.',
    }),
  ),
  newDeviceEvent: Schema.optionalKey(
    NewDeviceEventSchema.annotate({ description: 'Notifications about new devices.' }),
  ),
  newPermissionsEvent: Schema.optionalKey(
    NewPermissionsEventSchema.annotate({ description: 'Notifications about new app permissions.' }),
  ),
  notificationType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of the notification.' }),
  ),
  productApprovalEvent: Schema.optionalKey(
    ProductApprovalEventSchema.annotate({
      description: "Notifications about changes to a product's approval status.",
    }),
  ),
  productAvailabilityChangeEvent: Schema.optionalKey(
    ProductAvailabilityChangeEventSchema.annotate({
      description: 'Notifications about product availability changes.',
    }),
  ),
  timestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
    }),
  ),
}).annotate({ description: 'A notification of one event relating to an enterprise.' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationSetSchema = Schema.Struct({
  notification: Schema.optionalKey(
    Schema.Array(NotificationSchema).annotate({
      description: 'The notifications received, or empty if no notifications are present.',
    }),
  ),
  notificationSetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
    }),
  ),
}).annotate({
  description:
    'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
})

export type NotificationSet = Schema.Schema.Type<typeof NotificationSetSchema>

export const PageInfoSchema = Schema.Struct({
  resultPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of results returned in one page. ! The number of results included in the API response.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the first result returned in the current page.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of results available on the backend ! The total number of results in the result set.',
    }),
  ),
}).annotate({
  description:
    'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
})

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const PermissionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A longer description of the Permissions resource, giving more details of what it affects.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the permission.' })),
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque string uniquely identifying the permission.',
    }),
  ),
}).annotate({
  description:
    'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const TrackInfoSchema = Schema.Struct({
  trackAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A modifiable name for a track. This is the visible name in the play developer console.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
    }),
  ),
}).annotate({ description: 'Id to name association of a track.' })

export type TrackInfo = Schema.Schema.Type<typeof TrackInfoSchema>

export const ProductPermissionSchema = Schema.Struct({
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque string uniquely identifying the permission.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['required', 'accepted']).annotate({
      description: 'Whether the permission has been accepted or not.',
    }),
  ),
}).annotate({
  description:
    'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
})

export type ProductPermission = Schema.Schema.Type<typeof ProductPermissionSchema>

export const ProductSigningCertificateSchema = Schema.Struct({
  certificateHashSha1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
    }),
  ),
  certificateHashSha256: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base64 urlsafe encoded SHA2-256 hash of the certificate.',
    }),
  ),
})

export type ProductSigningCertificate = Schema.Schema.Type<typeof ProductSigningCertificateSchema>

export const ProductSchema = Schema.Struct({
  appRestrictionsSchema: Schema.optionalKey(
    AppRestrictionsSchemaSchema.annotate({ description: 'The app restriction schema' }),
  ),
  appTracks: Schema.optionalKey(
    Schema.Array(TrackInfoSchema).annotate({
      description: 'The tracks visible to the enterprise.',
    }),
  ),
  appVersion: Schema.optionalKey(
    Schema.Array(AppVersionSchema).annotate({
      description: 'App versions currently available for this product.',
    }),
  ),
  authorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the author of the product (for example, the app developer).',
    }),
  ),
  availableCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The countries which this app is available in.',
    }),
  ),
  availableTracks: Schema.optionalKey(
    Schema.Array(Schema.Literals(['appTrackUnspecified', 'production', 'beta', 'alpha'])).annotate({
      description: 'Deprecated, use appTracks instead.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' }),
  ),
  contentRating: Schema.optionalKey(
    Schema.Literals(['ratingUnknown', 'all', 'preTeen', 'teen', 'mature']).annotate({
      description: 'The content rating for this app.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized promotional description, if available.' }),
  ),
  detailsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the (consumer) Google Play details page for the product.',
    }),
  ),
  distributionChannel: Schema.optionalKey(
    Schema.Literals(['publicGoogleHosted', 'privateGoogleHosted', 'privateSelfHosted']).annotate({
      description:
        'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.Literals(['featureUnknown', 'vpnApp'])).annotate({
      description: 'Noteworthy features (if any) of this product.',
    }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
    }),
  ),
  lastUpdatedTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
    }),
  ),
  minAndroidSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum Android SDK necessary to run the app.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(ProductPermissionSchema).annotate({
      description: 'A list of permissions required by the app.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
    }),
  ),
  productPricing: Schema.optionalKey(
    Schema.Literals(['unknown', 'free', 'freeWithInAppPurchase', 'paid']).annotate({
      description:
        'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
    }),
  ),
  recentChanges: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the recent changes made to the app.' }),
  ),
  requiresContainerApp: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deprecated.' })),
  screenshotUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of screenshot links representing the app.',
    }),
  ),
  signingCertificate: Schema.optionalKey(
    ProductSigningCertificateSchema.annotate({
      description: 'The certificate used to sign this product.',
    }),
  ),
  smallIconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the product.' })),
  workDetailsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
    }),
  ),
}).annotate({
  description:
    'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductPermissionsSchema = Schema.Struct({
  permission: Schema.optionalKey(
    Schema.Array(ProductPermissionSchema).annotate({
      description: 'The permissions required by the app.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
    }),
  ),
}).annotate({
  description:
    'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
})

export type ProductPermissions = Schema.Schema.Type<typeof ProductPermissionsSchema>

export const ProductVisibilitySchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product ID to make visible to the user. Required for each item in the productVisibility list.',
    }),
  ),
  trackIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Grants the user visibility to the specified product track(s), identified by trackIds.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(Schema.Literals(['appTrackUnspecified', 'production', 'beta', 'alpha'])).annotate({
      description: 'Deprecated. Use trackIds instead.',
    }),
  ),
}).annotate({ description: 'A product to be made visible to a user.' })

export type ProductVisibility = Schema.Schema.Type<typeof ProductVisibilitySchema>

export const ProductSetSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of product IDs making up the set of products.',
    }),
  ),
  productSetBehavior: Schema.optionalKey(
    Schema.Literals(['unknown', 'whitelist', 'includeAll', 'allApproved']).annotate({
      description:
        'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
    }),
  ),
  productVisibility: Schema.optionalKey(
    Schema.Array(ProductVisibilitySchema).annotate({
      description:
        "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
    }),
  ),
}).annotate({ description: 'A set of products.' })

export type ProductSet = Schema.Schema.Type<typeof ProductSetSchema>

export const ProductsApproveRequestSchema = Schema.Struct({
  approvalUrlInfo: Schema.optionalKey(
    ApprovalUrlInfoSchema.annotate({
      description:
        "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
    }),
  ),
  approvedPermissions: Schema.optionalKey(
    Schema.Literals(['currentPermissionsOnly', 'allPermissions']).annotate({
      description:
        'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
    }),
  ),
})

export type ProductsApproveRequest = Schema.Schema.Type<typeof ProductsApproveRequestSchema>

export const ProductsGenerateApprovalUrlResponseSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
    }),
  ),
})

export type ProductsGenerateApprovalUrlResponse = Schema.Schema.Type<
  typeof ProductsGenerateApprovalUrlResponseSchema
>

export const TokenPaginationSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
    }),
  ),
  previousPageToken: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
})

export type TokenPagination = Schema.Schema.Type<typeof TokenPaginationSchema>

export const ProductsListResponseSchema = Schema.Struct({
  pageInfo: Schema.optionalKey(
    PageInfoSchema.annotate({ description: 'General pagination information.' }),
  ),
  product: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({
      description:
        'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
    }),
  ),
  tokenPagination: Schema.optionalKey(
    TokenPaginationSchema.annotate({ description: 'Pagination information for token pagination.' }),
  ),
})

export type ProductsListResponse = Schema.Schema.Type<typeof ProductsListResponseSchema>

export const ServiceAccountKeySchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
    }),
  ),
  publicData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['googleCredentials', 'pkcs12']).annotate({
      description: 'The file format of the generated key data.',
    }),
  ),
}).annotate({ description: 'Credentials that can be used to authenticate as a service account.' })

export type ServiceAccountKey = Schema.Schema.Type<typeof ServiceAccountKeySchema>

export const ServiceAccountSchema = Schema.Struct({
  key: Schema.optionalKey(
    ServiceAccountKeySchema.annotate({
      description: 'Credentials that can be used to authenticate as this ServiceAccount.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account name of the service account, in the form of an email address. Assigned by the server.',
    }),
  ),
}).annotate({
  description:
    'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
})

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const ServiceAccountKeysListResponseSchema = Schema.Struct({
  serviceAccountKey: Schema.optionalKey(
    Schema.Array(ServiceAccountKeySchema).annotate({
      description: 'The service account credentials.',
    }),
  ),
})

export type ServiceAccountKeysListResponse = Schema.Schema.Type<
  typeof ServiceAccountKeysListResponseSchema
>

export const SignupInfoSchema = Schema.Struct({
  completionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
    }),
  ),
}).annotate({
  description:
    'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
})

export type SignupInfo = Schema.Schema.Type<typeof SignupInfoSchema>

export const StoreClusterSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description:
        'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
    }),
  ),
  orderInPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
    }),
  ),
  productId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
    }),
  ),
}).annotate({
  description:
    'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
})

export type StoreCluster = Schema.Schema.Type<typeof StoreClusterSchema>

export const StoreLayoutSchema = Schema.Struct({
  homepageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
    }),
  ),
  storeLayoutType: Schema.optionalKey(
    Schema.Literals(['unknown', 'basic', 'custom']).annotate({
      description:
        'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
    }),
  ),
}).annotate({
  description:
    'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
})

export type StoreLayout = Schema.Schema.Type<typeof StoreLayoutSchema>

export const StoreLayoutClustersListResponseSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    Schema.Array(StoreClusterSchema).annotate({ description: 'A store cluster of an enterprise.' }),
  ),
})

export type StoreLayoutClustersListResponse = Schema.Schema.Type<
  typeof StoreLayoutClustersListResponseSchema
>

export const StorePageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
    }),
  ),
  link: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description:
        'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
    }),
  ),
}).annotate({
  description:
    'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
})

export type StorePage = Schema.Schema.Type<typeof StorePageSchema>

export const StoreLayoutPagesListResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Array(StorePageSchema).annotate({ description: 'A store page of an enterprise.' }),
  ),
})

export type StoreLayoutPagesListResponse = Schema.Schema.Type<
  typeof StoreLayoutPagesListResponseSchema
>

export const UsersListResponseSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'A user of an enterprise.' }),
  ),
})

export type UsersListResponse = Schema.Schema.Type<typeof UsersListResponseSchema>

export const WebAppIconSchema = Schema.Struct({
  imageData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
    }),
  ),
}).annotate({ description: 'Icon for a web app.' })

export type WebAppIcon = Schema.Schema.Type<typeof WebAppIconSchema>

export const WebAppSchema = Schema.Struct({
  displayMode: Schema.optionalKey(
    Schema.Literals(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen']).annotate({
      description:
        'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
    }),
  ),
  icons: Schema.optionalKey(
    Schema.Array(WebAppIconSchema).annotate({
      description:
        'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
    }),
  ),
  isPublished: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag whether the app has been published to the Play store yet.',
    }),
  ),
  startUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start URL, i.e. the URL that should load when the user opens the application.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
    }),
  ),
  webAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
    }),
  ),
}).annotate({
  description:
    "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
})

export type WebApp = Schema.Schema.Type<typeof WebAppSchema>

export const WebAppsListResponseSchema = Schema.Struct({
  webApp: Schema.optionalKey(
    Schema.Array(WebAppSchema).annotate({ description: 'The manifest describing a web app.' }),
  ),
})

export type WebAppsListResponse = Schema.Schema.Type<typeof WebAppsListResponseSchema>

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
      domain: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterprisesListResponseSchema),
})

export const postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler = defineHandler({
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
      notificationSetId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAndroidenterpriseV1EnterprisesCompleteSignupHandler = defineHandler({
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
      completionToken: Schema.optionalKey(Schema.String),
      enterpriseToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseSchema),
})

export const postAndroidenterpriseV1EnterprisesEnrollHandler = defineHandler({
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
      token: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(EnterpriseSchema),
  response: Schema.toStandardSchemaV1(EnterpriseSchema),
})

export const postAndroidenterpriseV1EnterprisesPullNotificationSetHandler = defineHandler({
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
      requestMode: Schema.optionalKey(
        Schema.Literals(['waitForNotifications', 'returnImmediately']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationSetSchema),
})

export const postAndroidenterpriseV1EnterprisesSignupUrlHandler = defineHandler({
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
      callbackUrl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SignupInfoSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EnterpriseSchema),
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(EnterpriseAccountSchema),
  response: Schema.toStandardSchemaV1(EnterpriseAccountSchema),
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
        deviceType: Schema.optionalKey(
          Schema.Literals(['unknown', 'dedicatedDevice', 'knowledgeWorker']),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CreateEnrollmentTokenResponseSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AdministratorWebTokenSpecSchema),
  response: Schema.toStandardSchemaV1(AdministratorWebTokenSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GroupLicensesListResponseSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, groupLicenseId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(GroupLicenseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, groupLicenseId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(GroupLicenseUsersListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
      approved: Schema.optionalKey(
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
      language: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
      query: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductsListResponseSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
  ),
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
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
        language: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AppRestrictionsSchemaSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(ProductsApproveRequestSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
      }),
    ),
    response: Schema.toStandardSchemaV1(ProductsGenerateApprovalUrlResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(ManagedConfigurationsSettingsListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(ProductPermissionsSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, productId: Schema.String }),
    ),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
    response: Schema.toStandardSchemaV1(EnterprisesSendTestPushNotificationResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
      keyType: Schema.optionalKey(Schema.Literals(['googleCredentials', 'pkcs12'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceAccountSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
    response: Schema.toStandardSchemaV1(ServiceAccountKeysListResponseSchema),
  },
)

export const postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(ServiceAccountKeySchema),
    response: Schema.toStandardSchemaV1(ServiceAccountKeySchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, keyId: Schema.String }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(StoreLayoutSchema),
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(StoreLayoutSchema),
  response: Schema.toStandardSchemaV1(StoreLayoutSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(StoreLayoutPagesListResponseSchema),
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(StorePageSchema),
  response: Schema.toStandardSchemaV1(StorePageSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, pageId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(StorePageSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, pageId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(StorePageSchema),
    response: Schema.toStandardSchemaV1(StorePageSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, pageId: Schema.String }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, pageId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(StoreLayoutClustersListResponseSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, pageId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(StoreClusterSchema),
    response: Schema.toStandardSchemaV1(StoreClusterSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        pageId: Schema.String,
        clusterId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(StoreClusterSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        pageId: Schema.String,
        clusterId: Schema.String,
      }),
    ),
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
    json: Schema.toStandardSchemaV1(StoreClusterSchema),
    response: Schema.toStandardSchemaV1(StoreClusterSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        pageId: Schema.String,
        clusterId: Schema.String,
      }),
    ),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
      email: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersListResponseSchema),
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
  ),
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
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(ProductSetSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(ProductSetSchema),
    response: Schema.toStandardSchemaV1(ProductSetSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(DevicesListResponseSchema),
  },
)

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(DeviceSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
        updateMask: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeviceSchema),
    response: Schema.toStandardSchemaV1(DeviceSchema),
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(InstallsListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        installId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(InstallSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        installId: Schema.String,
      }),
    ),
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
    json: Schema.toStandardSchemaV1(InstallSchema),
    response: Schema.toStandardSchemaV1(InstallSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        installId: Schema.String,
      }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(ManagedConfigurationsForDeviceListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        managedConfigurationForDeviceId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        managedConfigurationForDeviceId: Schema.String,
      }),
    ),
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
    json: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
    response: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
        managedConfigurationForDeviceId: Schema.String,
      }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(DeviceStateSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        deviceId: Schema.String,
      }),
    ),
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
    json: Schema.toStandardSchemaV1(DeviceStateSchema),
    response: Schema.toStandardSchemaV1(DeviceStateSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(EntitlementsListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        entitlementId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(EntitlementSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        entitlementId: Schema.String,
      }),
    ),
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
        install: Schema.optionalKey(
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
    json: Schema.toStandardSchemaV1(EntitlementSchema),
    response: Schema.toStandardSchemaV1(EntitlementSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        entitlementId: Schema.String,
      }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, userId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(ManagedConfigurationsForUserListResponseSchema),
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        managedConfigurationForUserId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        managedConfigurationForUserId: Schema.String,
      }),
    ),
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
    json: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
    response: Schema.toStandardSchemaV1(ManagedConfigurationSchema),
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        enterpriseId: Schema.String,
        userId: Schema.String,
        managedConfigurationForUserId: Schema.String,
      }),
    ),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(WebAppsListResponseSchema),
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enterpriseId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(WebAppSchema),
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, webAppId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ enterpriseId: Schema.String, webAppId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(WebAppSchema),
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ enterpriseId: Schema.String, webAppId: Schema.String }),
    ),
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
  },
)

export const getAndroidenterpriseV1PermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ permissionId: Schema.String })),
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
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})
