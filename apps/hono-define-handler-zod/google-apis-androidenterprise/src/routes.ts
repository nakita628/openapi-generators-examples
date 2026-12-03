import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdministratorSchema = z
  .object({ email: z.string().meta({ description: "The admin's email address." }).exactOptional() })
  .meta({
    description:
      'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
  })

export type Administrator = z.infer<typeof AdministratorSchema>

export const AdministratorWebTokenSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'An opaque token to be passed to the Play front-end to generate an iframe.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A token authorizing an admin to access an iframe.' })

export type AdministratorWebToken = z.infer<typeof AdministratorWebTokenSchema>

export const AdministratorWebTokenSpecManagedConfigurationsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether the Managed Configuration page is displayed. Default is true.' })
    .exactOptional(),
})

export type AdministratorWebTokenSpecManagedConfigurations = z.infer<
  typeof AdministratorWebTokenSpecManagedConfigurationsSchema
>

export const AdministratorWebTokenSpecPlaySearchSchema = z.object({
  approveApps: z
    .boolean()
    .meta({ description: 'Allow access to the iframe in approve mode. Default is false.' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description: 'Whether the managed Play Search apps page is displayed. Default is true.',
    })
    .exactOptional(),
})

export type AdministratorWebTokenSpecPlaySearch = z.infer<
  typeof AdministratorWebTokenSpecPlaySearchSchema
>

export const AdministratorWebTokenSpecPrivateAppsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether the Private Apps page is displayed. Default is true.' })
    .exactOptional(),
})

export type AdministratorWebTokenSpecPrivateApps = z.infer<
  typeof AdministratorWebTokenSpecPrivateAppsSchema
>

export const AdministratorWebTokenSpecStoreBuilderSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether the Organize apps page is displayed. Default is true.' })
    .exactOptional(),
})

export type AdministratorWebTokenSpecStoreBuilder = z.infer<
  typeof AdministratorWebTokenSpecStoreBuilderSchema
>

export const AdministratorWebTokenSpecWebAppsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Whether the Web Apps page is displayed. Default is true.' })
    .exactOptional(),
})

export type AdministratorWebTokenSpecWebApps = z.infer<
  typeof AdministratorWebTokenSpecWebAppsSchema
>

export const AdministratorWebTokenSpecZeroTouchSchema = z.object({
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
    })
    .exactOptional(),
})

export type AdministratorWebTokenSpecZeroTouch = z.infer<
  typeof AdministratorWebTokenSpecZeroTouchSchema
>

export const AdministratorWebTokenSpecSchema = z
  .object({
    managedConfigurations: AdministratorWebTokenSpecManagedConfigurationsSchema.meta({
      description: 'Options for displaying the Managed Configuration page.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
      })
      .exactOptional(),
    permission: z
      .array(z.enum(['unknown', 'approveApps', 'manageMcm']))
      .meta({ description: 'Deprecated. Use PlaySearch.approveApps.' })
      .exactOptional(),
    playSearch: AdministratorWebTokenSpecPlaySearchSchema.meta({
      description: 'Options for displaying the managed Play Search apps page.',
    }).exactOptional(),
    privateApps: AdministratorWebTokenSpecPrivateAppsSchema.meta({
      description: 'Options for displaying the Private Apps page.',
    }).exactOptional(),
    storeBuilder: AdministratorWebTokenSpecStoreBuilderSchema.meta({
      description: 'Options for displaying the Organize apps page.',
    }).exactOptional(),
    webApps: AdministratorWebTokenSpecWebAppsSchema.meta({
      description: 'Options for displaying the Web Apps page.',
    }).exactOptional(),
    zeroTouch: AdministratorWebTokenSpecZeroTouchSchema.meta({
      description: 'Options for displaying the Zero Touch page.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
  })

export type AdministratorWebTokenSpec = z.infer<typeof AdministratorWebTokenSpecSchema>

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = z
  .object({
    type: z
      .enum([
        'bool',
        'string',
        'integer',
        'choice',
        'multiselect',
        'hidden',
        'bundle',
        'bundleArray',
      ])
      .meta({ description: 'The type of the value being provided.' })
      .exactOptional(),
    valueBool: z
      .boolean()
      .meta({ description: 'The boolean value - this will only be present if type is bool.' })
      .exactOptional(),
    valueInteger: z
      .int32()
      .meta({ description: 'The integer value - this will only be present if type is integer.' })
      .exactOptional(),
    valueMultiselect: z
      .array(z.string())
      .meta({
        description:
          'The list of string values - this will only be present if type is multiselect.',
      })
      .exactOptional(),
    valueString: z
      .string()
      .meta({
        description: 'The string value - this will be present for types string, choice and hidden.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A typed value for the restriction.' })

export type AppRestrictionsSchemaRestrictionRestrictionValue = z.infer<
  typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema
>

type AppRestrictionsSchemaRestrictionType = {
  defaultValue?: z.infer<typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema>
  description?: string
  entry?: string[]
  entryValue?: string[]
  key?: string
  nestedRestriction?: AppRestrictionsSchemaRestrictionType[]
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

export const AppRestrictionsSchemaRestrictionSchema: z.ZodType<AppRestrictionsSchemaRestrictionType> =
  z
    .object({
      defaultValue: AppRestrictionsSchemaRestrictionRestrictionValueSchema.meta({
        description:
          'The default value of the restriction. bundle and bundleArray restrictions never have a default value.',
      }).exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'A longer description of the restriction, giving more detail of what it affects.',
        })
        .exactOptional(),
      entry: z
        .array(z.string())
        .meta({
          description:
            "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
        })
        .exactOptional(),
      entryValue: z
        .array(z.string())
        .meta({
          description:
            "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
        })
        .exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
        })
        .exactOptional(),
      nestedRestriction: z
        .array(z.lazy(() => AppRestrictionsSchemaRestrictionSchema))
        .meta({
          description:
            'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
        })
        .exactOptional(),
      restrictionType: z
        .enum([
          'bool',
          'string',
          'integer',
          'choice',
          'multiselect',
          'hidden',
          'bundle',
          'bundleArray',
        ])
        .meta({ description: 'The type of the restriction.' })
        .exactOptional(),
      title: z.string().meta({ description: 'The name of the restriction.' }).exactOptional(),
    })
    .meta({
      description:
        'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
    })

export type AppRestrictionsSchemaRestriction = z.infer<
  typeof AppRestrictionsSchemaRestrictionSchema
>

export const AppRestrictionsSchemaSchema = z
  .object({
    kind: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    restrictions: z
      .array(AppRestrictionsSchemaRestrictionSchema)
      .meta({ description: 'The set of restrictions that make up this schema.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the list of app restrictions available to be pre-configured for the product.',
  })

export type AppRestrictionsSchema = z.infer<typeof AppRestrictionsSchemaSchema>

export const AppRestrictionsSchemaChangeEventSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
  })

export type AppRestrictionsSchemaChangeEvent = z.infer<
  typeof AppRestrictionsSchemaChangeEventSchema
>

export const KeyedAppStateSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
      })
      .exactOptional(),
    severity: z
      .enum(['severityUnknown', 'severityInfo', 'severityError'])
      .meta({ description: 'Severity of the app state. This field will always be present.' })
      .exactOptional(),
    stateTimestampMillis: z
      .string()
      .meta({
        description:
          'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
  })

export type KeyedAppState = z.infer<typeof KeyedAppStateSchema>

export const AppStateSchema = z
  .object({
    keyedAppState: z
      .array(KeyedAppStateSchema)
      .meta({ description: 'List of keyed app states. This field will always be present.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the app. This field will always be present.' })
      .exactOptional(),
  })
  .meta({ description: 'List of states set by the app.' })

export type AppState = z.infer<typeof AppStateSchema>

export const AppUpdateEventSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
  })

export type AppUpdateEvent = z.infer<typeof AppUpdateEventSchema>

export const AppVersionSchema = z
  .object({
    isProduction: z
      .boolean()
      .meta({ description: 'True if this version is a production APK.' })
      .exactOptional(),
    track: z
      .enum(['appTrackUnspecified', 'production', 'beta', 'alpha'])
      .meta({ description: 'Deprecated, use trackId instead.' })
      .exactOptional(),
    trackId: z
      .array(z.string())
      .meta({
        description:
          "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
      })
      .exactOptional(),
    versionCode: z
      .int32()
      .meta({ description: 'Unique increasing identifier for the app version.' })
      .exactOptional(),
    versionString: z
      .string()
      .meta({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      })
      .exactOptional(),
  })
  .meta({ description: 'This represents a single version of the app.' })

export type AppVersion = z.infer<typeof AppVersionSchema>

export const ApprovalUrlInfoSchema = z
  .object({
    approvalUrl: z
      .string()
      .meta({
        description:
          "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information on an approval URL.' })

export type ApprovalUrlInfo = z.infer<typeof ApprovalUrlInfoSchema>

export const AuthenticationTokenSchema = z
  .object({
    token: z
      .string()
      .meta({
        description:
          'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
  })

export type AuthenticationToken = z.infer<typeof AuthenticationTokenSchema>

export const AutoInstallConstraintSchema = z
  .object({
    chargingStateConstraint: z
      .enum(['chargingStateConstraintUnspecified', 'chargingNotRequired', 'chargingRequired'])
      .meta({ description: 'Charging state constraint.' })
      .exactOptional(),
    deviceIdleStateConstraint: z
      .enum(['deviceIdleStateConstraintUnspecified', 'deviceIdleNotRequired', 'deviceIdleRequired'])
      .meta({ description: 'Device idle state constraint.' })
      .exactOptional(),
    networkTypeConstraint: z
      .enum(['networkTypeConstraintUnspecified', 'anyNetwork', 'unmeteredNetwork'])
      .meta({ description: 'Network type constraint.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
  })

export type AutoInstallConstraint = z.infer<typeof AutoInstallConstraintSchema>

export const AutoInstallPolicySchema = z.object({
  autoInstallConstraint: z
    .array(AutoInstallConstraintSchema)
    .meta({
      description:
        'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
    })
    .exactOptional(),
  autoInstallMode: z
    .enum(['autoInstallModeUnspecified', 'doNotAutoInstall', 'autoInstallOnce', 'forceAutoInstall'])
    .meta({ description: 'The auto-install mode. If unset defaults to "doNotAutoInstall".' })
    .exactOptional(),
  autoInstallPriority: z
    .int32()
    .meta({
      description:
        'The priority of the install, as an unsigned integer. A lower number means higher priority.',
    })
    .exactOptional(),
  minimumVersionCode: z
    .int32()
    .meta({
      description:
        'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
    })
    .exactOptional(),
})

export type AutoInstallPolicy = z.infer<typeof AutoInstallPolicySchema>

export const VariableSetSchema = z
  .object({
    placeholder: z
      .string()
      .meta({ description: 'The placeholder string; defined by EMM.' })
      .exactOptional(),
    userValue: z
      .string()
      .meta({ description: 'The value of the placeholder, specific to the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
  })

export type VariableSet = z.infer<typeof VariableSetSchema>

export const ConfigurationVariablesSchema = z
  .object({
    mcmId: z
      .string()
      .meta({ description: 'The ID of the managed configurations settings.' })
      .exactOptional(),
    variableSet: z
      .array(VariableSetSchema)
      .meta({ description: 'The variable set that is attributed to the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
  })

export type ConfigurationVariables = z.infer<typeof ConfigurationVariablesSchema>

export const CreateEnrollmentTokenResponseSchema = z
  .object({
    enrollmentToken: z.string().meta({ description: 'Enrollment token.' }).exactOptional(),
  })
  .meta({ description: 'Response message for create enrollment token.' })

export type CreateEnrollmentTokenResponse = z.infer<typeof CreateEnrollmentTokenResponseSchema>

export const MaintenanceWindowSchema = z
  .object({
    durationMs: z
      .string()
      .meta({
        description:
          'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
      })
      .exactOptional(),
    startTimeAfterMidnightMs: z
      .string()
      .meta({
        description:
          'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const EnterpriseAuthenticationAppLinkConfigSchema = z
  .object({ uri: z.string().meta({ description: 'An authentication url.' }).exactOptional() })
  .meta({
    description:
      'An authentication URL configuration for the authenticator app of an identity provider.',
  })

export type EnterpriseAuthenticationAppLinkConfig = z.infer<
  typeof EnterpriseAuthenticationAppLinkConfigSchema
>

type ManagedPropertyType = {
  key?: string
  valueBool?: boolean
  valueBundle?: z.infer<typeof ManagedPropertyBundleSchema>
  valueBundleArray?: z.infer<typeof ManagedPropertyBundleSchema>[]
  valueInteger?: number
  valueString?: string
  valueStringArray?: string[]
}

export const ManagedPropertySchema: z.ZodType<ManagedPropertyType> = z
  .object({
    key: z
      .string()
      .meta({ description: 'The unique key that identifies the property.' })
      .exactOptional(),
    valueBool: z
      .boolean()
      .meta({
        description:
          'The boolean value - this will only be present if type of the property is bool.',
      })
      .exactOptional(),
    valueBundle: z
      .lazy(() => ManagedPropertyBundleSchema)
      .meta({
        description:
          'The bundle of managed properties - this will only be present if type of the property is bundle.',
      })
      .exactOptional(),
    valueBundleArray: z
      .array(z.lazy(() => ManagedPropertyBundleSchema))
      .meta({
        description:
          'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
      })
      .exactOptional(),
    valueInteger: z
      .int32()
      .meta({
        description:
          'The integer value - this will only be present if type of the property is integer.',
      })
      .exactOptional(),
    valueString: z
      .string()
      .meta({
        description:
          'The string value - this will only be present if type of the property is string, choice or hidden.',
      })
      .exactOptional(),
    valueStringArray: z
      .array(z.string())
      .meta({
        description:
          'The list of string values - this will only be present if type of the property is multiselect.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
  })

export type ManagedProperty = z.infer<typeof ManagedPropertySchema>

type ManagedPropertyBundleType = { managedProperty?: z.infer<typeof ManagedPropertySchema>[] }

export const ManagedPropertyBundleSchema: z.ZodType<ManagedPropertyBundleType> = z
  .object({
    managedProperty: z
      .array(z.lazy(() => ManagedPropertySchema))
      .meta({ description: 'The list of managed properties.' })
      .exactOptional(),
  })
  .meta({ description: 'A bundle of managed properties.' })

export type ManagedPropertyBundle = z.infer<typeof ManagedPropertyBundleSchema>

export const ManagedConfigurationSchema = z
  .object({
    configurationVariables: ConfigurationVariablesSchema.meta({
      description:
        'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
    }).exactOptional(),
    kind: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    managedProperty: z
      .array(ManagedPropertySchema)
      .meta({ description: 'The set of managed properties for this configuration.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
  })

export type ManagedConfiguration = z.infer<typeof ManagedConfigurationSchema>

export const ProductPolicySchema = z
  .object({
    autoInstallPolicy: AutoInstallPolicySchema.meta({
      description: 'The auto-install policy for the product.',
    }).exactOptional(),
    autoUpdateMode: z
      .enum([
        'autoUpdateModeUnspecified',
        'autoUpdateDefault',
        'autoUpdatePostponed',
        'autoUpdateHighPriority',
      ])
      .meta({ description: 'The auto-update mode for the product.' })
      .exactOptional(),
    enterpriseAuthenticationAppLinkConfigs: z
      .array(EnterpriseAuthenticationAppLinkConfigSchema)
      .meta({
        description:
          "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
      })
      .exactOptional(),
    managedConfiguration: ManagedConfigurationSchema.meta({
      description: 'The managed configuration for the product.',
    }).exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product. For example, "app:com.google.android.gm".' })
      .exactOptional(),
    trackIds: z
      .array(z.string())
      .meta({
        description:
          'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
      })
      .exactOptional(),
    tracks: z
      .array(z.enum(['appTrackUnspecified', 'production', 'beta', 'alpha']))
      .meta({ description: 'Deprecated. Use trackIds instead.' })
      .exactOptional(),
  })
  .meta({ description: 'The policy for a product.' })

export type ProductPolicy = z.infer<typeof ProductPolicySchema>

export const PolicySchema = z
  .object({
    autoUpdatePolicy: z
      .enum(['autoUpdatePolicyUnspecified', 'choiceToTheUser', 'never', 'wifiOnly', 'always'])
      .meta({
        description:
          'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
      })
      .exactOptional(),
    deviceReportPolicy: z
      .enum(['deviceReportPolicyUnspecified', 'deviceReportDisabled', 'deviceReportEnabled'])
      .meta({
        description:
          'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
      })
      .exactOptional(),
    maintenanceWindow: MaintenanceWindowSchema.meta({
      description:
        'The maintenance window defining when apps running in the foreground should be updated.',
    }).exactOptional(),
    productAvailabilityPolicy: z
      .enum(['productAvailabilityPolicyUnspecified', 'whitelist', 'all'])
      .meta({
        description:
          'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
      })
      .exactOptional(),
    productPolicy: z
      .array(ProductPolicySchema)
      .meta({
        description:
          'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The device policy for a given managed device.' })

export type Policy = z.infer<typeof PolicySchema>

export const DeviceReportSchema = z
  .object({
    appState: z
      .array(AppStateSchema)
      .meta({
        description:
          "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
      })
      .exactOptional(),
    lastUpdatedTimestampMillis: z
      .string()
      .meta({
        description:
          'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Device report updated with the latest app states for managed apps on the device.',
  })

export type DeviceReport = z.infer<typeof DeviceReportSchema>

export const DeviceSchema = z
  .object({
    androidId: z
      .string()
      .meta({
        description:
          'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
      })
      .exactOptional(),
    device: z
      .string()
      .meta({
        description:
          'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
      })
      .exactOptional(),
    latestBuildFingerprint: z
      .string()
      .meta({ description: 'The build fingerprint of the device if known.' })
      .exactOptional(),
    maker: z
      .string()
      .meta({
        description:
          'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
      })
      .exactOptional(),
    managementType: z
      .enum(['managedDevice', 'managedProfile', 'containerApp', 'unmanagedProfile'])
      .meta({
        description:
          'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description: 'The model name of the device. This comes from android.os.Build.MODEL.',
      })
      .exactOptional(),
    policy: PolicySchema.meta({
      description: 'The policy enforced on the device.',
    }).exactOptional(),
    product: z
      .string()
      .meta({
        description: 'The product name of the device. This comes from android.os.Build.PRODUCT.',
      })
      .exactOptional(),
    report: DeviceReportSchema.meta({
      description: 'The device report updated with the latest app states.',
    }).exactOptional(),
    retailBrand: z
      .string()
      .meta({
        description:
          'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
      })
      .exactOptional(),
    sdkVersion: z.int32().meta({ description: 'API compatibility version.' }).exactOptional(),
  })
  .meta({
    description:
      'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
  })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceReportUpdateEventSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'The Android ID of the device. This field will always be present.' })
      .exactOptional(),
    report: DeviceReportSchema.meta({
      description:
        'The device report updated with the latest app states. This field will always be present.',
    }).exactOptional(),
    userId: z
      .string()
      .meta({ description: 'The ID of the user. This field will always be present.' })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when an updated device report is available.' })

export type DeviceReportUpdateEvent = z.infer<typeof DeviceReportUpdateEventSchema>

export const DeviceStateSchema = z
  .object({
    accountState: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The state of a user's device, as accessed by the getState and setState methods on device resources.",
  })

export type DeviceState = z.infer<typeof DeviceStateSchema>

export const DevicesListResponseSchema = z.object({
  device: z.array(DeviceSchema).meta({ description: 'A managed device.' }).exactOptional(),
})

export type DevicesListResponse = z.infer<typeof DevicesListResponseSchema>

export const GoogleAuthenticationSettingsSchema = z
  .object({
    dedicatedDevicesAllowed: z
      .enum(['dedicatedDevicesAllowedUnspecified', 'disallowed', 'allowed'])
      .meta({ description: 'Whether dedicated devices are allowed.' })
      .exactOptional(),
    googleAuthenticationRequired: z
      .enum(['googleAuthenticationRequiredUnspecified', 'notRequired', 'required'])
      .meta({ description: 'Whether Google authentication is required.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains settings for Google-provided user authentication.' })

export type GoogleAuthenticationSettings = z.infer<typeof GoogleAuthenticationSettingsSchema>

export const EnterpriseSchema = z
  .object({
    administrator: z
      .array(AdministratorSchema)
      .meta({
        description:
          'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
      })
      .exactOptional(),
    googleAuthenticationSettings: GoogleAuthenticationSettingsSchema.meta({
      description: 'Output only. Settings for Google-provided user authentication.',
      readOnly: true,
    }).exactOptional(),
    id: z.string().meta({ description: 'The unique ID for the enterprise.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the enterprise, for example, "Example, Inc".' })
      .exactOptional(),
    primaryDomain: z
      .string()
      .meta({ description: 'The enterprise\'s primary domain, such as "example.com".' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
  })

export type Enterprise = z.infer<typeof EnterpriseSchema>

export const EnterpriseAccountSchema = z
  .object({
    accountEmail: z
      .string()
      .meta({ description: 'The email address of the service account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
  })

export type EnterpriseAccount = z.infer<typeof EnterpriseAccountSchema>

export const EnterprisesListResponseSchema = z.object({
  enterprise: z.array(EnterpriseSchema).meta({ description: 'An enterprise.' }).exactOptional(),
})

export type EnterprisesListResponse = z.infer<typeof EnterprisesListResponseSchema>

export const EnterprisesSendTestPushNotificationResponseSchema = z.object({
  messageId: z
    .string()
    .meta({ description: 'The message ID of the test push notification that was sent.' })
    .exactOptional(),
  topicName: z
    .string()
    .meta({
      description:
        "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
    })
    .exactOptional(),
})

export type EnterprisesSendTestPushNotificationResponse = z.infer<
  typeof EnterprisesSendTestPushNotificationResponseSchema
>

export const EntitlementSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
      })
      .exactOptional(),
    reason: z
      .enum(['free', 'groupLicense', 'userPurchase'])
      .meta({
        description:
          'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
  })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const EntitlementsListResponseSchema = z.object({
  entitlement: z
    .array(EntitlementSchema)
    .meta({
      description:
        'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
    })
    .exactOptional(),
})

export type EntitlementsListResponse = z.infer<typeof EntitlementsListResponseSchema>

export const GroupLicenseSchema = z
  .object({
    acquisitionKind: z
      .enum(['free', 'bulkPurchase'])
      .meta({
        description:
          'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
      })
      .exactOptional(),
    approval: z
      .enum(['approved', 'unapproved'])
      .meta({
        description:
          'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
      })
      .exactOptional(),
    numProvisioned: z
      .int32()
      .meta({
        description:
          'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
      })
      .exactOptional(),
    numPurchased: z
      .int32()
      .meta({
        description:
          'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
      })
      .exactOptional(),
    permissions: z
      .enum(['currentApproved', 'needsReapproval', 'allCurrentAndFutureApproved'])
      .meta({
        description:
          'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
  })

export type GroupLicense = z.infer<typeof GroupLicenseSchema>

export const UserSchema = z
  .object({
    accountIdentifier: z
      .string()
      .meta({
        description:
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
      })
      .exactOptional(),
    accountType: z
      .enum(['deviceAccount', 'userAccount'])
      .meta({
        description:
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID for the user.' }).exactOptional(),
    managementType: z
      .enum(['googleManaged', 'emmManaged'])
      .meta({
        description:
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
      })
      .exactOptional(),
    primaryEmail: z
      .string()
      .meta({
        description:
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
  })

export type User = z.infer<typeof UserSchema>

export const GroupLicenseUsersListResponseSchema = z.object({
  user: z.array(UserSchema).meta({ description: 'A user of an enterprise.' }).exactOptional(),
})

export type GroupLicenseUsersListResponse = z.infer<typeof GroupLicenseUsersListResponseSchema>

export const GroupLicensesListResponseSchema = z.object({
  groupLicense: z
    .array(GroupLicenseSchema)
    .meta({ description: 'A group license for a product approved for use in the enterprise.' })
    .exactOptional(),
})

export type GroupLicensesListResponse = z.infer<typeof GroupLicensesListResponseSchema>

export const InstallSchema = z
  .object({
    installState: z
      .enum(['installed', 'installPending'])
      .meta({
        description:
          'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
      })
      .exactOptional(),
    versionCode: z
      .int32()
      .meta({
        description:
          'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
  })

export type Install = z.infer<typeof InstallSchema>

export const InstallFailureEventSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'The Android ID of the device. This field will always be present.' })
      .exactOptional(),
    failureDetails: z
      .string()
      .meta({ description: 'Additional details on the failure if applicable.' })
      .exactOptional(),
    failureReason: z
      .enum(['unknown', 'timeout'])
      .meta({
        description: 'The reason for the installation failure. This field will always be present.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'The ID of the user. This field will always be present.' })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when an app installation failed on a device' })

export type InstallFailureEvent = z.infer<typeof InstallFailureEventSchema>

export const InstallsListResponseSchema = z.object({
  install: z
    .array(InstallSchema)
    .meta({
      description:
        'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
    })
    .exactOptional(),
})

export type InstallsListResponse = z.infer<typeof InstallsListResponseSchema>

export const LocalizedTextSchema = z
  .object({
    locale: z
      .string()
      .meta({ description: 'The BCP47 tag for a locale. (e.g. "en-US", "de").' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text localized in the associated locale.' })
      .exactOptional(),
  })
  .meta({ description: 'A localized string with its locale.' })

export type LocalizedText = z.infer<typeof LocalizedTextSchema>

export const ManagedConfigurationsForDeviceListResponseSchema = z.object({
  managedConfigurationForDevice: z
    .array(ManagedConfigurationSchema)
    .meta({ description: 'A managed configuration for an app on a specific device.' })
    .exactOptional(),
})

export type ManagedConfigurationsForDeviceListResponse = z.infer<
  typeof ManagedConfigurationsForDeviceListResponseSchema
>

export const ManagedConfigurationsForUserListResponseSchema = z.object({
  managedConfigurationForUser: z
    .array(ManagedConfigurationSchema)
    .meta({ description: 'A managed configuration for an app for a specific user.' })
    .exactOptional(),
})

export type ManagedConfigurationsForUserListResponse = z.infer<
  typeof ManagedConfigurationsForUserListResponseSchema
>

export const ManagedConfigurationsSettingsSchema = z
  .object({
    lastUpdatedTimestampMillis: z
      .string()
      .meta({
        description:
          'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
      })
      .exactOptional(),
    mcmId: z
      .string()
      .meta({ description: 'The ID of the managed configurations settings.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the managed configurations settings.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
  })

export type ManagedConfigurationsSettings = z.infer<typeof ManagedConfigurationsSettingsSchema>

export const ManagedConfigurationsSettingsListResponseSchema = z.object({
  managedConfigurationsSettings: z
    .array(ManagedConfigurationsSettingsSchema)
    .meta({
      description:
        'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
    })
    .exactOptional(),
})

export type ManagedConfigurationsSettingsListResponse = z.infer<
  typeof ManagedConfigurationsSettingsListResponseSchema
>

export const NewDeviceEventSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'The Android ID of the device. This field will always be present.' })
      .exactOptional(),
    dpcPackageName: z.string().meta({ description: 'Policy app on the device.' }).exactOptional(),
    managementType: z
      .enum(['managedDevice', 'managedProfile'])
      .meta({
        description:
          'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'The ID of the user. This field will always be present.' })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when a new device is ready to be managed.' })

export type NewDeviceEvent = z.infer<typeof NewDeviceEventSchema>

export const NewPermissionsEventSchema = z
  .object({
    approvedPermissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
      })
      .exactOptional(),
    requestedPermissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when new permissions are added to an app.' })

export type NewPermissionsEvent = z.infer<typeof NewPermissionsEventSchema>

export const ProductApprovalEventSchema = z
  .object({
    approved: z
      .enum(['unknown', 'approved', 'unapproved'])
      .meta({
        description:
          'Whether the product was approved or unapproved. This field will always be present.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({ description: "An event generated when a product's approval status is changed." })

export type ProductApprovalEvent = z.infer<typeof ProductApprovalEventSchema>

export const ProductAvailabilityChangeEventSchema = z
  .object({
    availabilityStatus: z
      .enum(['unknown', 'available', 'removed', 'unpublished'])
      .meta({ description: 'The new state of the product. This field will always be present.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
      })
      .exactOptional(),
  })
  .meta({ description: "An event generated whenever a product's availability changes." })

export type ProductAvailabilityChangeEvent = z.infer<typeof ProductAvailabilityChangeEventSchema>

export const NotificationSchema = z
  .object({
    appRestrictionsSchemaChangeEvent: AppRestrictionsSchemaChangeEventSchema.meta({
      description: 'Notifications about new app restrictions schema changes.',
    }).exactOptional(),
    appUpdateEvent: AppUpdateEventSchema.meta({
      description: 'Notifications about app updates.',
    }).exactOptional(),
    deviceReportUpdateEvent: DeviceReportUpdateEventSchema.meta({
      description: 'Notifications about device report updates.',
    }).exactOptional(),
    enterpriseId: z
      .string()
      .meta({
        description:
          'The ID of the enterprise for which the notification is sent. This will always be present.',
      })
      .exactOptional(),
    installFailureEvent: InstallFailureEventSchema.meta({
      description: 'Notifications about an app installation failure.',
    }).exactOptional(),
    newDeviceEvent: NewDeviceEventSchema.meta({
      description: 'Notifications about new devices.',
    }).exactOptional(),
    newPermissionsEvent: NewPermissionsEventSchema.meta({
      description: 'Notifications about new app permissions.',
    }).exactOptional(),
    notificationType: z
      .enum([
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
      ])
      .meta({ description: 'Type of the notification.' })
      .exactOptional(),
    productApprovalEvent: ProductApprovalEventSchema.meta({
      description: "Notifications about changes to a product's approval status.",
    }).exactOptional(),
    productAvailabilityChangeEvent: ProductAvailabilityChangeEventSchema.meta({
      description: 'Notifications about product availability changes.',
    }).exactOptional(),
    timestampMillis: z
      .string()
      .meta({
        description:
          'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A notification of one event relating to an enterprise.' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationSetSchema = z
  .object({
    notification: z
      .array(NotificationSchema)
      .meta({
        description: 'The notifications received, or empty if no notifications are present.',
      })
      .exactOptional(),
    notificationSetId: z
      .string()
      .meta({
        description:
          'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
  })

export type NotificationSet = z.infer<typeof NotificationSetSchema>

export const PageInfoSchema = z
  .object({
    resultPerPage: z
      .int32()
      .meta({
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'Index of the first result returned in the current page.' })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const PermissionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A longer description of the Permissions resource, giving more details of what it affects.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
    permissionId: z
      .string()
      .meta({ description: 'An opaque string uniquely identifying the permission.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
  })

export type Permission = z.infer<typeof PermissionSchema>

export const TrackInfoSchema = z
  .object({
    trackAlias: z
      .string()
      .meta({
        description:
          'A modifiable name for a track. This is the visible name in the play developer console.',
      })
      .exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Id to name association of a track.' })

export type TrackInfo = z.infer<typeof TrackInfoSchema>

export const ProductPermissionSchema = z
  .object({
    permissionId: z
      .string()
      .meta({ description: 'An opaque string uniquely identifying the permission.' })
      .exactOptional(),
    state: z
      .enum(['required', 'accepted'])
      .meta({ description: 'Whether the permission has been accepted or not.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
  })

export type ProductPermission = z.infer<typeof ProductPermissionSchema>

export const ProductSigningCertificateSchema = z.object({
  certificateHashSha1: z
    .string()
    .meta({
      description:
        'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
    })
    .exactOptional(),
  certificateHashSha256: z
    .string()
    .meta({ description: 'The base64 urlsafe encoded SHA2-256 hash of the certificate.' })
    .exactOptional(),
})

export type ProductSigningCertificate = z.infer<typeof ProductSigningCertificateSchema>

export const ProductSchema = z
  .object({
    appRestrictionsSchema: AppRestrictionsSchemaSchema.meta({
      description: 'The app restriction schema',
    }).exactOptional(),
    appTracks: z
      .array(TrackInfoSchema)
      .meta({ description: 'The tracks visible to the enterprise.' })
      .exactOptional(),
    appVersion: z
      .array(AppVersionSchema)
      .meta({ description: 'App versions currently available for this product.' })
      .exactOptional(),
    authorName: z
      .string()
      .meta({
        description: 'The name of the author of the product (for example, the app developer).',
      })
      .exactOptional(),
    availableCountries: z
      .array(z.string())
      .meta({ description: 'The countries which this app is available in.' })
      .exactOptional(),
    availableTracks: z
      .array(z.enum(['appTrackUnspecified', 'production', 'beta', 'alpha']))
      .meta({ description: 'Deprecated, use appTracks instead.' })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' })
      .exactOptional(),
    contentRating: z
      .enum(['ratingUnknown', 'all', 'preTeen', 'teen', 'mature'])
      .meta({ description: 'The content rating for this app.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The localized promotional description, if available.' })
      .exactOptional(),
    detailsUrl: z
      .string()
      .meta({ description: 'A link to the (consumer) Google Play details page for the product.' })
      .exactOptional(),
    distributionChannel: z
      .enum(['publicGoogleHosted', 'privateGoogleHosted', 'privateSelfHosted'])
      .meta({
        description:
          'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
      })
      .exactOptional(),
    features: z
      .array(z.enum(['featureUnknown', 'vpnApp']))
      .meta({ description: 'Noteworthy features (if any) of this product.' })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({
        description:
          'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
      })
      .exactOptional(),
    lastUpdatedTimestampMillis: z
      .string()
      .meta({
        description:
          'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
      })
      .exactOptional(),
    minAndroidSdkVersion: z
      .int32()
      .meta({ description: 'The minimum Android SDK necessary to run the app.' })
      .exactOptional(),
    permissions: z
      .array(ProductPermissionSchema)
      .meta({ description: 'A list of permissions required by the app.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
      })
      .exactOptional(),
    productPricing: z
      .enum(['unknown', 'free', 'freeWithInAppPurchase', 'paid'])
      .meta({
        description:
          'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
      })
      .exactOptional(),
    recentChanges: z
      .string()
      .meta({ description: 'A description of the recent changes made to the app.' })
      .exactOptional(),
    requiresContainerApp: z.boolean().meta({ description: 'Deprecated.' }).exactOptional(),
    screenshotUrls: z
      .array(z.string())
      .meta({ description: 'A list of screenshot links representing the app.' })
      .exactOptional(),
    signingCertificate: ProductSigningCertificateSchema.meta({
      description: 'The certificate used to sign this product.',
    }).exactOptional(),
    smallIconUrl: z
      .string()
      .meta({
        description:
          'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The name of the product.' }).exactOptional(),
    workDetailsUrl: z
      .string()
      .meta({
        description:
          'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
  })

export type Product = z.infer<typeof ProductSchema>

export const ProductPermissionsSchema = z
  .object({
    permission: z
      .array(ProductPermissionSchema)
      .meta({ description: 'The permissions required by the app.' })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
  })

export type ProductPermissions = z.infer<typeof ProductPermissionsSchema>

export const ProductVisibilitySchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The product ID to make visible to the user. Required for each item in the productVisibility list.',
      })
      .exactOptional(),
    trackIds: z
      .array(z.string())
      .meta({
        description:
          'Grants the user visibility to the specified product track(s), identified by trackIds.',
      })
      .exactOptional(),
    tracks: z
      .array(z.enum(['appTrackUnspecified', 'production', 'beta', 'alpha']))
      .meta({ description: 'Deprecated. Use trackIds instead.' })
      .exactOptional(),
  })
  .meta({ description: 'A product to be made visible to a user.' })

export type ProductVisibility = z.infer<typeof ProductVisibilitySchema>

export const ProductSetSchema = z
  .object({
    productId: z
      .array(z.string())
      .meta({ description: 'The list of product IDs making up the set of products.' })
      .exactOptional(),
    productSetBehavior: z
      .enum(['unknown', 'whitelist', 'includeAll', 'allApproved'])
      .meta({
        description:
          'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
      })
      .exactOptional(),
    productVisibility: z
      .array(ProductVisibilitySchema)
      .meta({
        description:
          "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A set of products.' })

export type ProductSet = z.infer<typeof ProductSetSchema>

export const ProductsApproveRequestSchema = z.object({
  approvalUrlInfo: ApprovalUrlInfoSchema.meta({
    description:
      "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
  }).exactOptional(),
  approvedPermissions: z
    .enum(['currentPermissionsOnly', 'allPermissions'])
    .meta({
      description:
        'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
    })
    .exactOptional(),
})

export type ProductsApproveRequest = z.infer<typeof ProductsApproveRequestSchema>

export const ProductsGenerateApprovalUrlResponseSchema = z.object({
  url: z
    .string()
    .meta({
      description:
        'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
    })
    .exactOptional(),
})

export type ProductsGenerateApprovalUrlResponse = z.infer<
  typeof ProductsGenerateApprovalUrlResponseSchema
>

export const TokenPaginationSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      })
      .exactOptional(),
    previousPageToken: z.string().exactOptional(),
  })
  .meta({
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  })

export type TokenPagination = z.infer<typeof TokenPaginationSchema>

export const ProductsListResponseSchema = z.object({
  pageInfo: PageInfoSchema.meta({ description: 'General pagination information.' }).exactOptional(),
  product: z
    .array(ProductSchema)
    .meta({
      description:
        'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
    })
    .exactOptional(),
  tokenPagination: TokenPaginationSchema.meta({
    description: 'Pagination information for token pagination.',
  }).exactOptional(),
})

export type ProductsListResponse = z.infer<typeof ProductsListResponseSchema>

export const ServiceAccountKeySchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
      })
      .exactOptional(),
    publicData: z
      .string()
      .meta({
        description:
          'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
      })
      .exactOptional(),
    type: z
      .enum(['googleCredentials', 'pkcs12'])
      .meta({ description: 'The file format of the generated key data.' })
      .exactOptional(),
  })
  .meta({ description: 'Credentials that can be used to authenticate as a service account.' })

export type ServiceAccountKey = z.infer<typeof ServiceAccountKeySchema>

export const ServiceAccountSchema = z
  .object({
    key: ServiceAccountKeySchema.meta({
      description: 'Credentials that can be used to authenticate as this ServiceAccount.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The account name of the service account, in the form of an email address. Assigned by the server.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
  })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const ServiceAccountKeysListResponseSchema = z.object({
  serviceAccountKey: z
    .array(ServiceAccountKeySchema)
    .meta({ description: 'The service account credentials.' })
    .exactOptional(),
})

export type ServiceAccountKeysListResponse = z.infer<typeof ServiceAccountKeysListResponseSchema>

export const SignupInfoSchema = z
  .object({
    completionToken: z
      .string()
      .meta({
        description:
          'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
  })

export type SignupInfo = z.infer<typeof SignupInfoSchema>

export const StoreClusterSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
      })
      .exactOptional(),
    name: z
      .array(LocalizedTextSchema)
      .meta({
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      })
      .exactOptional(),
    orderInPage: z
      .string()
      .meta({
        description:
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
      })
      .exactOptional(),
    productId: z
      .array(z.string())
      .meta({
        description:
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
  })

export type StoreCluster = z.infer<typeof StoreClusterSchema>

export const StoreLayoutSchema = z
  .object({
    homepageId: z
      .string()
      .meta({
        description:
          'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
      })
      .exactOptional(),
    storeLayoutType: z
      .enum(['unknown', 'basic', 'custom'])
      .meta({
        description:
          'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
  })

export type StoreLayout = z.infer<typeof StoreLayoutSchema>

export const StoreLayoutClustersListResponseSchema = z.object({
  cluster: z
    .array(StoreClusterSchema)
    .meta({ description: 'A store cluster of an enterprise.' })
    .exactOptional(),
})

export type StoreLayoutClustersListResponse = z.infer<typeof StoreLayoutClustersListResponseSchema>

export const StorePageSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
      })
      .exactOptional(),
    link: z
      .array(z.string())
      .meta({
        description:
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
      })
      .exactOptional(),
    name: z
      .array(LocalizedTextSchema)
      .meta({
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
  })

export type StorePage = z.infer<typeof StorePageSchema>

export const StoreLayoutPagesListResponseSchema = z.object({
  page: z
    .array(StorePageSchema)
    .meta({ description: 'A store page of an enterprise.' })
    .exactOptional(),
})

export type StoreLayoutPagesListResponse = z.infer<typeof StoreLayoutPagesListResponseSchema>

export const UsersListResponseSchema = z.object({
  user: z.array(UserSchema).meta({ description: 'A user of an enterprise.' }).exactOptional(),
})

export type UsersListResponse = z.infer<typeof UsersListResponseSchema>

export const WebAppIconSchema = z
  .object({
    imageData: z
      .string()
      .meta({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'Icon for a web app.' })

export type WebAppIcon = z.infer<typeof WebAppIconSchema>

export const WebAppSchema = z
  .object({
    displayMode: z
      .enum(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen'])
      .meta({
        description:
          'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
      })
      .exactOptional(),
    icons: z
      .array(WebAppIconSchema)
      .meta({
        description:
          'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
      })
      .exactOptional(),
    isPublished: z
      .boolean()
      .meta({ description: 'A flag whether the app has been published to the Play store yet.' })
      .exactOptional(),
    startUrl: z
      .string()
      .meta({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({
        description:
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      })
      .exactOptional(),
    webAppId: z
      .string()
      .meta({
        description:
          'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
  })

export type WebApp = z.infer<typeof WebAppSchema>

export const WebAppsListResponseSchema = z.object({
  webApp: z
    .array(WebAppSchema)
    .meta({ description: 'The manifest describing a web app.' })
    .exactOptional(),
})

export type WebAppsListResponse = z.infer<typeof WebAppsListResponseSchema>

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
    domain: z.string(),
  }),
  response: EnterprisesListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler = defineHandler({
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
    notificationSetId: z.string().exactOptional(),
  }),
})

export const postAndroidenterpriseV1EnterprisesCompleteSignupHandler = defineHandler({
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
    completionToken: z.string().exactOptional(),
    enterpriseToken: z.string().exactOptional(),
  }),
  response: EnterpriseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnrollHandler = defineHandler({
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
    token: z.string(),
  }),
  json: EnterpriseSchema,
  response: EnterpriseSchema,
})

export const postAndroidenterpriseV1EnterprisesPullNotificationSetHandler = defineHandler({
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
    requestMode: z.enum(['waitForNotifications', 'returnImmediately']).exactOptional(),
  }),
  response: NotificationSetSchema,
})

export const postAndroidenterpriseV1EnterprisesSignupUrlHandler = defineHandler({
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
    callbackUrl: z.string().exactOptional(),
  }),
  response: SignupInfoSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  response: EnterpriseSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: EnterpriseAccountSchema,
  response: EnterpriseAccountSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string() }),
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
      deviceType: z.enum(['unknown', 'dedicatedDevice', 'knowledgeWorker']).exactOptional(),
    }),
    response: CreateEnrollmentTokenResponseSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: AdministratorWebTokenSpecSchema,
  response: AdministratorWebTokenSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  response: GroupLicensesListResponseSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), groupLicenseId: z.string() }),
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
    response: GroupLicenseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), groupLicenseId: z.string() }),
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
    response: GroupLicenseUsersListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
    approved: z.stringbool().exactOptional(),
    language: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: ProductsListResponseSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
    language: z.string().exactOptional(),
  }),
  response: ProductSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
      language: z.string().exactOptional(),
    }),
    response: AppRestrictionsSchemaSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
    json: ProductsApproveRequestSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
    }),
    response: ProductsGenerateApprovalUrlResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
    response: ManagedConfigurationsSettingsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
    response: ProductPermissionsSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), productId: z.string() }),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string() }),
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
    response: EnterprisesSendTestPushNotificationResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
    keyType: z.enum(['googleCredentials', 'pkcs12']).exactOptional(),
  }),
  response: ServiceAccountSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler = defineHandler(
  {
    param: z.object({ enterpriseId: z.string() }),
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
    response: ServiceAccountKeysListResponseSchema,
  },
)

export const postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string() }),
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
    json: ServiceAccountKeySchema,
    response: ServiceAccountKeySchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), keyId: z.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  response: StoreLayoutSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: StoreLayoutSchema,
  response: StoreLayoutSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  response: StoreLayoutPagesListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: StorePageSchema,
  response: StorePageSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string() }),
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
    response: StorePageSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string() }),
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
    json: StorePageSchema,
    response: StorePageSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string() }),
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
    response: StoreLayoutClustersListResponseSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string() }),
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
    json: StoreClusterSchema,
    response: StoreClusterSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string(), clusterId: z.string() }),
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
    response: StoreClusterSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string(), clusterId: z.string() }),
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
    json: StoreClusterSchema,
    response: StoreClusterSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), pageId: z.string(), clusterId: z.string() }),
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
    email: z.string(),
  }),
  response: UsersListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
  response: UserSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
  json: UserSchema,
  response: UserSchema,
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    response: AuthenticationTokenSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    response: ProductSetSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    json: ProductSetSchema,
    response: ProductSetSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler = defineHandler(
  {
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    response: DevicesListResponseSchema,
  },
)

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
    response: DeviceSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
      updateMask: z.string().exactOptional(),
    }),
    json: DeviceSchema,
    response: DeviceSchema,
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
    response: InstallsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      installId: z.string(),
    }),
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
    response: InstallSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      installId: z.string(),
    }),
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
    json: InstallSchema,
    response: InstallSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      installId: z.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
    response: ManagedConfigurationsForDeviceListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      managedConfigurationForDeviceId: z.string(),
    }),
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
    response: ManagedConfigurationSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      managedConfigurationForDeviceId: z.string(),
    }),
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
    json: ManagedConfigurationSchema,
    response: ManagedConfigurationSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      deviceId: z.string(),
      managedConfigurationForDeviceId: z.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
    response: DeviceStateSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), deviceId: z.string() }),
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
    json: DeviceStateSchema,
    response: DeviceStateSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    response: EntitlementsListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), entitlementId: z.string() }),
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
    response: EntitlementSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), entitlementId: z.string() }),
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
      install: z.stringbool().exactOptional(),
    }),
    json: EntitlementSchema,
    response: EntitlementSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string(), entitlementId: z.string() }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler =
  defineHandler({
    param: z.object({ enterpriseId: z.string(), userId: z.string() }),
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
    response: ManagedConfigurationsForUserListResponseSchema,
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      managedConfigurationForUserId: z.string(),
    }),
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
    response: ManagedConfigurationSchema,
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      managedConfigurationForUserId: z.string(),
    }),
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
    json: ManagedConfigurationSchema,
    response: ManagedConfigurationSchema,
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: z.object({
      enterpriseId: z.string(),
      userId: z.string(),
      managedConfigurationForUserId: z.string(),
    }),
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  response: WebAppsListResponseSchema,
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: z.object({ enterpriseId: z.string() }),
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), webAppId: z.string() }),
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
  response: WebAppSchema,
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: z.object({ enterpriseId: z.string(), webAppId: z.string() }),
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
  json: WebAppSchema,
  response: WebAppSchema,
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler(
  {
    param: z.object({ enterpriseId: z.string(), webAppId: z.string() }),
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
  },
)

export const getAndroidenterpriseV1PermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permissionId: z.string() }),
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
    language: z.string().exactOptional(),
  }),
  response: PermissionSchema,
})
