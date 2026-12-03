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

export const AdministratorSchema = Type.Object(
  { email: Type.Optional(Type.String({ description: "The admin's email address." })) },
  {
    ref: 'Administrator',
    description:
      'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
  },
)

export type Administrator = Static<typeof AdministratorSchema>

export const AdministratorWebTokenSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({
        description: 'An opaque token to be passed to the Play front-end to generate an iframe.',
      }),
    ),
  },
  {
    ref: 'AdministratorWebToken',
    description: 'A token authorizing an admin to access an iframe.',
  },
)

export type AdministratorWebToken = Static<typeof AdministratorWebTokenSchema>

export const AdministratorWebTokenSpecManagedConfigurationsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Managed Configuration page is displayed. Default is true.',
      }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecManagedConfigurations' },
)

export type AdministratorWebTokenSpecManagedConfigurations = Static<
  typeof AdministratorWebTokenSpecManagedConfigurationsSchema
>

export const AdministratorWebTokenSpecPlaySearchSchema = Type.Object(
  {
    approveApps: Type.Optional(
      Type.Boolean({
        description: 'Allow access to the iframe in approve mode. Default is false.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the managed Play Search apps page is displayed. Default is true.',
      }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecPlaySearch' },
)

export type AdministratorWebTokenSpecPlaySearch = Static<
  typeof AdministratorWebTokenSpecPlaySearchSchema
>

export const AdministratorWebTokenSpecPrivateAppsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the Private Apps page is displayed. Default is true.' }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecPrivateApps' },
)

export type AdministratorWebTokenSpecPrivateApps = Static<
  typeof AdministratorWebTokenSpecPrivateAppsSchema
>

export const AdministratorWebTokenSpecStoreBuilderSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Organize apps page is displayed. Default is true.',
      }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecStoreBuilder' },
)

export type AdministratorWebTokenSpecStoreBuilder = Static<
  typeof AdministratorWebTokenSpecStoreBuilderSchema
>

export const AdministratorWebTokenSpecWebAppsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the Web Apps page is displayed. Default is true.' }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecWebApps' },
)

export type AdministratorWebTokenSpecWebApps = Static<typeof AdministratorWebTokenSpecWebAppsSchema>

export const AdministratorWebTokenSpecZeroTouchSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
      }),
    ),
  },
  { ref: 'AdministratorWebTokenSpecZeroTouch' },
)

export type AdministratorWebTokenSpecZeroTouch = Static<
  typeof AdministratorWebTokenSpecZeroTouchSchema
>

export const AdministratorWebTokenSpecSchema = Type.Object(
  {
    managedConfigurations: Type.Optional(AdministratorWebTokenSpecManagedConfigurationsSchema),
    parent: Type.Optional(
      Type.String({
        description:
          'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
      }),
    ),
    permission: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('unknown'),
          Type.Literal('approveApps'),
          Type.Literal('manageMcm'),
        ]),
        { description: 'Deprecated. Use PlaySearch.approveApps.' },
      ),
    ),
    playSearch: Type.Optional(AdministratorWebTokenSpecPlaySearchSchema),
    privateApps: Type.Optional(AdministratorWebTokenSpecPrivateAppsSchema),
    storeBuilder: Type.Optional(AdministratorWebTokenSpecStoreBuilderSchema),
    webApps: Type.Optional(AdministratorWebTokenSpecWebAppsSchema),
    zeroTouch: Type.Optional(AdministratorWebTokenSpecZeroTouchSchema),
  },
  {
    ref: 'AdministratorWebTokenSpec',
    description:
      'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
  },
)

export type AdministratorWebTokenSpec = Static<typeof AdministratorWebTokenSpecSchema>

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bool'),
          Type.Literal('string'),
          Type.Literal('integer'),
          Type.Literal('choice'),
          Type.Literal('multiselect'),
          Type.Literal('hidden'),
          Type.Literal('bundle'),
          Type.Literal('bundleArray'),
        ],
        { description: 'The type of the value being provided.' },
      ),
    ),
    valueBool: Type.Optional(
      Type.Boolean({
        description: 'The boolean value - this will only be present if type is bool.',
      }),
    ),
    valueInteger: Type.Optional(
      Type.Integer({
        description: 'The integer value - this will only be present if type is integer.',
      }),
    ),
    valueMultiselect: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of string values - this will only be present if type is multiselect.',
      }),
    ),
    valueString: Type.Optional(
      Type.String({
        description: 'The string value - this will be present for types string, choice and hidden.',
      }),
    ),
  },
  {
    ref: 'AppRestrictionsSchemaRestrictionRestrictionValue',
    description: 'A typed value for the restriction.',
  },
)

export type AppRestrictionsSchemaRestrictionRestrictionValue = Static<
  typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema
>

export const AppRestrictionsSchemaRestrictionSchema = Type.Cyclic(
  {
    AppRestrictionsSchemaRestrictionSchema: Type.Object(
      {
        defaultValue: Type.Optional(AppRestrictionsSchemaRestrictionRestrictionValueSchema),
        description: Type.Optional(
          Type.String({
            description:
              'A longer description of the restriction, giving more detail of what it affects.',
          }),
        ),
        entry: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
          }),
        ),
        entryValue: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
          }),
        ),
        key: Type.Optional(
          Type.String({
            description:
              'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
          }),
        ),
        nestedRestriction: Type.Optional(
          Type.Array(Type.Ref('AppRestrictionsSchemaRestrictionSchema'), {
            description:
              'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
          }),
        ),
        restrictionType: Type.Optional(
          Type.Union(
            [
              Type.Literal('bool'),
              Type.Literal('string'),
              Type.Literal('integer'),
              Type.Literal('choice'),
              Type.Literal('multiselect'),
              Type.Literal('hidden'),
              Type.Literal('bundle'),
              Type.Literal('bundleArray'),
            ],
            { description: 'The type of the restriction.' },
          ),
        ),
        title: Type.Optional(Type.String({ description: 'The name of the restriction.' })),
      },
      {
        description:
          'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
      },
    ),
  },
  'AppRestrictionsSchemaRestrictionSchema',
  { ref: 'AppRestrictionsSchemaRestriction' },
)

export type AppRestrictionsSchemaRestriction = Static<typeof AppRestrictionsSchemaRestrictionSchema>

export const AppRestrictionsSchemaSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Deprecated.' })),
    restrictions: Type.Optional(
      Type.Array(AppRestrictionsSchemaRestrictionSchema, {
        description: 'The set of restrictions that make up this schema.',
      }),
    ),
  },
  {
    ref: 'AppRestrictionsSchema',
    description:
      'Represents the list of app restrictions available to be pre-configured for the product.',
  },
)

export type AppRestrictionsSchema = Static<typeof AppRestrictionsSchemaSchema>

export const AppRestrictionsSchemaChangeEventSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'AppRestrictionsSchemaChangeEvent',
    description:
      'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
  },
)

export type AppRestrictionsSchemaChangeEvent = Static<typeof AppRestrictionsSchemaChangeEventSchema>

export const KeyedAppStateSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('severityUnknown'),
          Type.Literal('severityInfo'),
          Type.Literal('severityError'),
        ],
        { description: 'Severity of the app state. This field will always be present.' },
      ),
    ),
    stateTimestampMillis: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'KeyedAppState',
    description:
      'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
  },
)

export type KeyedAppState = Static<typeof KeyedAppStateSchema>

export const AppStateSchema = Type.Object(
  {
    keyedAppState: Type.Optional(
      Type.Array(KeyedAppStateSchema, {
        description: 'List of keyed app states. This field will always be present.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'The package name of the app. This field will always be present.',
      }),
    ),
  },
  { ref: 'AppState', description: 'List of states set by the app.' },
)

export type AppState = Static<typeof AppStateSchema>

export const AppUpdateEventSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'AppUpdateEvent',
    description:
      'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
  },
)

export type AppUpdateEvent = Static<typeof AppUpdateEventSchema>

export const AppVersionSchema = Type.Object(
  {
    isProduction: Type.Optional(
      Type.Boolean({ description: 'True if this version is a production APK.' }),
    ),
    track: Type.Optional(
      Type.Union(
        [
          Type.Literal('appTrackUnspecified'),
          Type.Literal('production'),
          Type.Literal('beta'),
          Type.Literal('alpha'),
        ],
        { description: 'Deprecated, use trackId instead.' },
      ),
    ),
    trackId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
      }),
    ),
    versionCode: Type.Optional(
      Type.Integer({ description: 'Unique increasing identifier for the app version.' }),
    ),
    versionString: Type.Optional(
      Type.String({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      }),
    ),
  },
  { ref: 'AppVersion', description: 'This represents a single version of the app.' },
)

export type AppVersion = Static<typeof AppVersionSchema>

export const ApprovalUrlInfoSchema = Type.Object(
  {
    approvalUrl: Type.Optional(
      Type.String({
        description:
          "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
      }),
    ),
  },
  { ref: 'ApprovalUrlInfo', description: 'Information on an approval URL.' },
)

export type ApprovalUrlInfo = Static<typeof ApprovalUrlInfoSchema>

export const AuthenticationTokenSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({
        description:
          'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
      }),
    ),
  },
  {
    ref: 'AuthenticationToken',
    description:
      "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
  },
)

export type AuthenticationToken = Static<typeof AuthenticationTokenSchema>

export const AutoInstallConstraintSchema = Type.Object(
  {
    chargingStateConstraint: Type.Optional(
      Type.Union(
        [
          Type.Literal('chargingStateConstraintUnspecified'),
          Type.Literal('chargingNotRequired'),
          Type.Literal('chargingRequired'),
        ],
        { description: 'Charging state constraint.' },
      ),
    ),
    deviceIdleStateConstraint: Type.Optional(
      Type.Union(
        [
          Type.Literal('deviceIdleStateConstraintUnspecified'),
          Type.Literal('deviceIdleNotRequired'),
          Type.Literal('deviceIdleRequired'),
        ],
        { description: 'Device idle state constraint.' },
      ),
    ),
    networkTypeConstraint: Type.Optional(
      Type.Union(
        [
          Type.Literal('networkTypeConstraintUnspecified'),
          Type.Literal('anyNetwork'),
          Type.Literal('unmeteredNetwork'),
        ],
        { description: 'Network type constraint.' },
      ),
    ),
  },
  {
    ref: 'AutoInstallConstraint',
    description:
      'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
  },
)

export type AutoInstallConstraint = Static<typeof AutoInstallConstraintSchema>

export const AutoInstallPolicySchema = Type.Object(
  {
    autoInstallConstraint: Type.Optional(
      Type.Array(AutoInstallConstraintSchema, {
        description:
          'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
      }),
    ),
    autoInstallMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('autoInstallModeUnspecified'),
          Type.Literal('doNotAutoInstall'),
          Type.Literal('autoInstallOnce'),
          Type.Literal('forceAutoInstall'),
        ],
        { description: 'The auto-install mode. If unset defaults to "doNotAutoInstall".' },
      ),
    ),
    autoInstallPriority: Type.Optional(
      Type.Integer({
        description:
          'The priority of the install, as an unsigned integer. A lower number means higher priority.',
      }),
    ),
    minimumVersionCode: Type.Optional(
      Type.Integer({
        description:
          'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
      }),
    ),
  },
  { ref: 'AutoInstallPolicy' },
)

export type AutoInstallPolicy = Static<typeof AutoInstallPolicySchema>

export const VariableSetSchema = Type.Object(
  {
    placeholder: Type.Optional(
      Type.String({ description: 'The placeholder string; defined by EMM.' }),
    ),
    userValue: Type.Optional(
      Type.String({ description: 'The value of the placeholder, specific to the user.' }),
    ),
  },
  {
    ref: 'VariableSet',
    description:
      "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
  },
)

export type VariableSet = Static<typeof VariableSetSchema>

export const ConfigurationVariablesSchema = Type.Object(
  {
    mcmId: Type.Optional(
      Type.String({ description: 'The ID of the managed configurations settings.' }),
    ),
    variableSet: Type.Optional(
      Type.Array(VariableSetSchema, {
        description: 'The variable set that is attributed to the user.',
      }),
    ),
  },
  {
    ref: 'ConfigurationVariables',
    description:
      'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
  },
)

export type ConfigurationVariables = Static<typeof ConfigurationVariablesSchema>

export const CreateEnrollmentTokenResponseSchema = Type.Object(
  { enrollmentToken: Type.Optional(Type.String({ description: 'Enrollment token.' })) },
  {
    ref: 'CreateEnrollmentTokenResponse',
    description: 'Response message for create enrollment token.',
  },
)

export type CreateEnrollmentTokenResponse = Static<typeof CreateEnrollmentTokenResponseSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    durationMs: Type.Optional(
      Type.String({
        description:
          'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
      }),
    ),
    startTimeAfterMidnightMs: Type.Optional(
      Type.String({
        description:
          'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
      }),
    ),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const EnterpriseAuthenticationAppLinkConfigSchema = Type.Object(
  { uri: Type.Optional(Type.String({ description: 'An authentication url.' })) },
  {
    ref: 'EnterpriseAuthenticationAppLinkConfig',
    description:
      'An authentication URL configuration for the authenticator app of an identity provider.',
  },
)

export type EnterpriseAuthenticationAppLinkConfig = Static<
  typeof EnterpriseAuthenticationAppLinkConfigSchema
>

export const ManagedPropertySchema = Type.Cyclic(
  {
    ManagedPropertyBundleSchema: Type.Object(
      {
        managedProperty: Type.Optional(
          Type.Array(Type.Ref('ManagedPropertySchema'), {
            description: 'The list of managed properties.',
          }),
        ),
      },
      { description: 'A bundle of managed properties.' },
    ),
    ManagedPropertySchema: Type.Object(
      {
        key: Type.Optional(
          Type.String({ description: 'The unique key that identifies the property.' }),
        ),
        valueBool: Type.Optional(
          Type.Boolean({
            description:
              'The boolean value - this will only be present if type of the property is bool.',
          }),
        ),
        valueBundle: Type.Optional(
          Type.Ref('ManagedPropertyBundleSchema', {
            description:
              'The bundle of managed properties - this will only be present if type of the property is bundle.',
          }),
        ),
        valueBundleArray: Type.Optional(
          Type.Array(Type.Ref('ManagedPropertyBundleSchema'), {
            description:
              'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
          }),
        ),
        valueInteger: Type.Optional(
          Type.Integer({
            description:
              'The integer value - this will only be present if type of the property is integer.',
          }),
        ),
        valueString: Type.Optional(
          Type.String({
            description:
              'The string value - this will only be present if type of the property is string, choice or hidden.',
          }),
        ),
        valueStringArray: Type.Optional(
          Type.Array(Type.String(), {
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
  },
  'ManagedPropertySchema',
  { ref: 'ManagedProperty' },
)

export type ManagedProperty = Static<typeof ManagedPropertySchema>

export const ManagedPropertyBundleSchema = Type.Cyclic(
  {
    ManagedPropertySchema: Type.Object(
      {
        key: Type.Optional(
          Type.String({ description: 'The unique key that identifies the property.' }),
        ),
        valueBool: Type.Optional(
          Type.Boolean({
            description:
              'The boolean value - this will only be present if type of the property is bool.',
          }),
        ),
        valueBundle: Type.Optional(
          Type.Ref('ManagedPropertyBundleSchema', {
            description:
              'The bundle of managed properties - this will only be present if type of the property is bundle.',
          }),
        ),
        valueBundleArray: Type.Optional(
          Type.Array(Type.Ref('ManagedPropertyBundleSchema'), {
            description:
              'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
          }),
        ),
        valueInteger: Type.Optional(
          Type.Integer({
            description:
              'The integer value - this will only be present if type of the property is integer.',
          }),
        ),
        valueString: Type.Optional(
          Type.String({
            description:
              'The string value - this will only be present if type of the property is string, choice or hidden.',
          }),
        ),
        valueStringArray: Type.Optional(
          Type.Array(Type.String(), {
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
    ManagedPropertyBundleSchema: Type.Object(
      {
        managedProperty: Type.Optional(
          Type.Array(Type.Ref('ManagedPropertySchema'), {
            description: 'The list of managed properties.',
          }),
        ),
      },
      { description: 'A bundle of managed properties.' },
    ),
  },
  'ManagedPropertyBundleSchema',
  { ref: 'ManagedPropertyBundle' },
)

export type ManagedPropertyBundle = Static<typeof ManagedPropertyBundleSchema>

export const ManagedConfigurationSchema = Type.Object(
  {
    configurationVariables: Type.Optional(ConfigurationVariablesSchema),
    kind: Type.Optional(Type.String({ description: 'Deprecated.' })),
    managedProperty: Type.Optional(
      Type.Array(ManagedPropertySchema, {
        description: 'The set of managed properties for this configuration.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
      }),
    ),
  },
  {
    ref: 'ManagedConfiguration',
    description:
      "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
  },
)

export type ManagedConfiguration = Static<typeof ManagedConfigurationSchema>

export const ProductPolicySchema = Type.Object(
  {
    autoInstallPolicy: Type.Optional(AutoInstallPolicySchema),
    autoUpdateMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('autoUpdateModeUnspecified'),
          Type.Literal('autoUpdateDefault'),
          Type.Literal('autoUpdatePostponed'),
          Type.Literal('autoUpdateHighPriority'),
        ],
        { description: 'The auto-update mode for the product.' },
      ),
    ),
    enterpriseAuthenticationAppLinkConfigs: Type.Optional(
      Type.Array(EnterpriseAuthenticationAppLinkConfigSchema, {
        description:
          "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
      }),
    ),
    managedConfiguration: Type.Optional(ManagedConfigurationSchema),
    productId: Type.Optional(
      Type.String({
        description: 'The ID of the product. For example, "app:com.google.android.gm".',
      }),
    ),
    trackIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('appTrackUnspecified'),
          Type.Literal('production'),
          Type.Literal('beta'),
          Type.Literal('alpha'),
        ]),
        { description: 'Deprecated. Use trackIds instead.' },
      ),
    ),
  },
  { ref: 'ProductPolicy', description: 'The policy for a product.' },
)

export type ProductPolicy = Static<typeof ProductPolicySchema>

export const PolicySchema = Type.Object(
  {
    autoUpdatePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('autoUpdatePolicyUnspecified'),
          Type.Literal('choiceToTheUser'),
          Type.Literal('never'),
          Type.Literal('wifiOnly'),
          Type.Literal('always'),
        ],
        {
          description:
            'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
        },
      ),
    ),
    deviceReportPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('deviceReportPolicyUnspecified'),
          Type.Literal('deviceReportDisabled'),
          Type.Literal('deviceReportEnabled'),
        ],
        {
          description:
            'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
        },
      ),
    ),
    maintenanceWindow: Type.Optional(MaintenanceWindowSchema),
    productAvailabilityPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('productAvailabilityPolicyUnspecified'),
          Type.Literal('whitelist'),
          Type.Literal('all'),
        ],
        {
          description:
            'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
        },
      ),
    ),
    productPolicy: Type.Optional(
      Type.Array(ProductPolicySchema, {
        description:
          'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
      }),
    ),
  },
  { ref: 'Policy', description: 'The device policy for a given managed device.' },
)

export type Policy = Static<typeof PolicySchema>

export const DeviceReportSchema = Type.Object(
  {
    appState: Type.Optional(
      Type.Array(AppStateSchema, {
        description:
          "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
      }),
    ),
    lastUpdatedTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'DeviceReport',
    description: 'Device report updated with the latest app states for managed apps on the device.',
  },
)

export type DeviceReport = Static<typeof DeviceReportSchema>

export const DeviceSchema = Type.Object(
  {
    androidId: Type.Optional(
      Type.String({
        description:
          'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
      }),
    ),
    device: Type.Optional(
      Type.String({
        description:
          'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
      }),
    ),
    latestBuildFingerprint: Type.Optional(
      Type.String({ description: 'The build fingerprint of the device if known.' }),
    ),
    maker: Type.Optional(
      Type.String({
        description:
          'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
      }),
    ),
    managementType: Type.Optional(
      Type.Union(
        [
          Type.Literal('managedDevice'),
          Type.Literal('managedProfile'),
          Type.Literal('containerApp'),
          Type.Literal('unmanagedProfile'),
        ],
        {
          description:
            'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
        },
      ),
    ),
    model: Type.Optional(
      Type.String({
        description: 'The model name of the device. This comes from android.os.Build.MODEL.',
      }),
    ),
    policy: Type.Optional(PolicySchema),
    product: Type.Optional(
      Type.String({
        description: 'The product name of the device. This comes from android.os.Build.PRODUCT.',
      }),
    ),
    report: Type.Optional(DeviceReportSchema),
    retailBrand: Type.Optional(
      Type.String({
        description:
          'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
      }),
    ),
    sdkVersion: Type.Optional(Type.Integer({ description: 'API compatibility version.' })),
  },
  {
    ref: 'Device',
    description:
      'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
  },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceReportUpdateEventSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description: 'The Android ID of the device. This field will always be present.',
      }),
    ),
    report: Type.Optional(DeviceReportSchema),
    userId: Type.Optional(
      Type.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  {
    ref: 'DeviceReportUpdateEvent',
    description: 'An event generated when an updated device report is available.',
  },
)

export type DeviceReportUpdateEvent = Static<typeof DeviceReportUpdateEventSchema>

export const DeviceStateSchema = Type.Object(
  {
    accountState: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
      }),
    ),
  },
  {
    ref: 'DeviceState',
    description:
      "The state of a user's device, as accessed by the getState and setState methods on device resources.",
  },
)

export type DeviceState = Static<typeof DeviceStateSchema>

export const DevicesListResponseSchema = Type.Object(
  { device: Type.Optional(Type.Array(DeviceSchema, { description: 'A managed device.' })) },
  { ref: 'DevicesListResponse' },
)

export type DevicesListResponse = Static<typeof DevicesListResponseSchema>

export const GoogleAuthenticationSettingsSchema = Type.Object(
  {
    dedicatedDevicesAllowed: Type.Optional(
      Type.Union(
        [
          Type.Literal('dedicatedDevicesAllowedUnspecified'),
          Type.Literal('disallowed'),
          Type.Literal('allowed'),
        ],
        { description: 'Whether dedicated devices are allowed.' },
      ),
    ),
    googleAuthenticationRequired: Type.Optional(
      Type.Union(
        [
          Type.Literal('googleAuthenticationRequiredUnspecified'),
          Type.Literal('notRequired'),
          Type.Literal('required'),
        ],
        { description: 'Whether Google authentication is required.' },
      ),
    ),
  },
  {
    ref: 'GoogleAuthenticationSettings',
    description: 'Contains settings for Google-provided user authentication.',
  },
)

export type GoogleAuthenticationSettings = Static<typeof GoogleAuthenticationSettingsSchema>

export const EnterpriseSchema = Type.Object(
  {
    administrator: Type.Optional(
      Type.Array(AdministratorSchema, {
        description:
          'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
      }),
    ),
    googleAuthenticationSettings: Type.Optional(GoogleAuthenticationSettingsSchema),
    id: Type.Optional(Type.String({ description: 'The unique ID for the enterprise.' })),
    name: Type.Optional(
      Type.String({ description: 'The name of the enterprise, for example, "Example, Inc".' }),
    ),
    primaryDomain: Type.Optional(
      Type.String({ description: 'The enterprise\'s primary domain, such as "example.com".' }),
    ),
  },
  {
    ref: 'Enterprise',
    description:
      'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
  },
)

export type Enterprise = Static<typeof EnterpriseSchema>

export const EnterpriseAccountSchema = Type.Object(
  {
    accountEmail: Type.Optional(
      Type.String({ description: 'The email address of the service account.' }),
    ),
  },
  {
    ref: 'EnterpriseAccount',
    description:
      'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
  },
)

export type EnterpriseAccount = Static<typeof EnterpriseAccountSchema>

export const EnterprisesListResponseSchema = Type.Object(
  { enterprise: Type.Optional(Type.Array(EnterpriseSchema, { description: 'An enterprise.' })) },
  { ref: 'EnterprisesListResponse' },
)

export type EnterprisesListResponse = Static<typeof EnterprisesListResponseSchema>

export const EnterprisesSendTestPushNotificationResponseSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.String({ description: 'The message ID of the test push notification that was sent.' }),
    ),
    topicName: Type.Optional(
      Type.String({
        description:
          "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
      }),
    ),
  },
  { ref: 'EnterprisesSendTestPushNotificationResponse' },
)

export type EnterprisesSendTestPushNotificationResponse = Static<
  typeof EnterprisesSendTestPushNotificationResponseSchema
>

export const EntitlementSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [Type.Literal('free'), Type.Literal('groupLicense'), Type.Literal('userPurchase')],
        {
          description:
            'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
        },
      ),
    ),
  },
  {
    ref: 'Entitlement',
    description:
      "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
  },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const EntitlementsListResponseSchema = Type.Object(
  {
    entitlement: Type.Optional(
      Type.Array(EntitlementSchema, {
        description:
          'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
      }),
    ),
  },
  { ref: 'EntitlementsListResponse' },
)

export type EntitlementsListResponse = Static<typeof EntitlementsListResponseSchema>

export const GroupLicenseSchema = Type.Object(
  {
    acquisitionKind: Type.Optional(
      Type.Union([Type.Literal('free'), Type.Literal('bulkPurchase')], {
        description:
          'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
      }),
    ),
    approval: Type.Optional(
      Type.Union([Type.Literal('approved'), Type.Literal('unapproved')], {
        description:
          'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
      }),
    ),
    numProvisioned: Type.Optional(
      Type.Integer({
        description:
          'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
      }),
    ),
    numPurchased: Type.Optional(
      Type.Integer({
        description:
          'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
      }),
    ),
    permissions: Type.Optional(
      Type.Union(
        [
          Type.Literal('currentApproved'),
          Type.Literal('needsReapproval'),
          Type.Literal('allCurrentAndFutureApproved'),
        ],
        {
          description:
            'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
        },
      ),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
      }),
    ),
  },
  {
    ref: 'GroupLicense',
    description:
      'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
  },
)

export type GroupLicense = Static<typeof GroupLicenseSchema>

export const UserSchema = Type.Object(
  {
    accountIdentifier: Type.Optional(
      Type.String({
        description:
          'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('deviceAccount'), Type.Literal('userAccount')], {
        description:
          'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID for the user.' })),
    managementType: Type.Optional(
      Type.Union([Type.Literal('googleManaged'), Type.Literal('emmManaged')], {
        description:
          'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
      }),
    ),
    primaryEmail: Type.Optional(
      Type.String({
        description:
          'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
      }),
    ),
  },
  {
    ref: 'User',
    description:
      'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
  },
)

export type User = Static<typeof UserSchema>

export const GroupLicenseUsersListResponseSchema = Type.Object(
  { user: Type.Optional(Type.Array(UserSchema, { description: 'A user of an enterprise.' })) },
  { ref: 'GroupLicenseUsersListResponse' },
)

export type GroupLicenseUsersListResponse = Static<typeof GroupLicenseUsersListResponseSchema>

export const GroupLicensesListResponseSchema = Type.Object(
  {
    groupLicense: Type.Optional(
      Type.Array(GroupLicenseSchema, {
        description: 'A group license for a product approved for use in the enterprise.',
      }),
    ),
  },
  { ref: 'GroupLicensesListResponse' },
)

export type GroupLicensesListResponse = Static<typeof GroupLicensesListResponseSchema>

export const InstallSchema = Type.Object(
  {
    installState: Type.Optional(
      Type.Union([Type.Literal('installed'), Type.Literal('installPending')], {
        description:
          'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
      }),
    ),
    versionCode: Type.Optional(
      Type.Integer({
        description:
          'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
      }),
    ),
  },
  {
    ref: 'Install',
    description:
      'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
  },
)

export type Install = Static<typeof InstallSchema>

export const InstallFailureEventSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description: 'The Android ID of the device. This field will always be present.',
      }),
    ),
    failureDetails: Type.Optional(
      Type.String({ description: 'Additional details on the failure if applicable.' }),
    ),
    failureReason: Type.Optional(
      Type.Union([Type.Literal('unknown'), Type.Literal('timeout')], {
        description: 'The reason for the installation failure. This field will always be present.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
      }),
    ),
    userId: Type.Optional(
      Type.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  {
    ref: 'InstallFailureEvent',
    description: 'An event generated when an app installation failed on a device',
  },
)

export type InstallFailureEvent = Static<typeof InstallFailureEventSchema>

export const InstallsListResponseSchema = Type.Object(
  {
    install: Type.Optional(
      Type.Array(InstallSchema, {
        description:
          'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
      }),
    ),
  },
  { ref: 'InstallsListResponse' },
)

export type InstallsListResponse = Static<typeof InstallsListResponseSchema>

export const LocalizedTextSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({ description: 'The BCP47 tag for a locale. (e.g. "en-US", "de").' }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The text localized in the associated locale.' }),
    ),
  },
  { ref: 'LocalizedText', description: 'A localized string with its locale.' },
)

export type LocalizedText = Static<typeof LocalizedTextSchema>

export const ManagedConfigurationsForDeviceListResponseSchema = Type.Object(
  {
    managedConfigurationForDevice: Type.Optional(
      Type.Array(ManagedConfigurationSchema, {
        description: 'A managed configuration for an app on a specific device.',
      }),
    ),
  },
  { ref: 'ManagedConfigurationsForDeviceListResponse' },
)

export type ManagedConfigurationsForDeviceListResponse = Static<
  typeof ManagedConfigurationsForDeviceListResponseSchema
>

export const ManagedConfigurationsForUserListResponseSchema = Type.Object(
  {
    managedConfigurationForUser: Type.Optional(
      Type.Array(ManagedConfigurationSchema, {
        description: 'A managed configuration for an app for a specific user.',
      }),
    ),
  },
  { ref: 'ManagedConfigurationsForUserListResponse' },
)

export type ManagedConfigurationsForUserListResponse = Static<
  typeof ManagedConfigurationsForUserListResponseSchema
>

export const ManagedConfigurationsSettingsSchema = Type.Object(
  {
    lastUpdatedTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
      }),
    ),
    mcmId: Type.Optional(
      Type.String({ description: 'The ID of the managed configurations settings.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the managed configurations settings.' }),
    ),
  },
  {
    ref: 'ManagedConfigurationsSettings',
    description:
      "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
  },
)

export type ManagedConfigurationsSettings = Static<typeof ManagedConfigurationsSettingsSchema>

export const ManagedConfigurationsSettingsListResponseSchema = Type.Object(
  {
    managedConfigurationsSettings: Type.Optional(
      Type.Array(ManagedConfigurationsSettingsSchema, {
        description:
          'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
      }),
    ),
  },
  { ref: 'ManagedConfigurationsSettingsListResponse' },
)

export type ManagedConfigurationsSettingsListResponse = Static<
  typeof ManagedConfigurationsSettingsListResponseSchema
>

export const NewDeviceEventSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description: 'The Android ID of the device. This field will always be present.',
      }),
    ),
    dpcPackageName: Type.Optional(Type.String({ description: 'Policy app on the device.' })),
    managementType: Type.Optional(
      Type.Union([Type.Literal('managedDevice'), Type.Literal('managedProfile')], {
        description:
          'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
      }),
    ),
    userId: Type.Optional(
      Type.String({ description: 'The ID of the user. This field will always be present.' }),
    ),
  },
  {
    ref: 'NewDeviceEvent',
    description: 'An event generated when a new device is ready to be managed.',
  },
)

export type NewDeviceEvent = Static<typeof NewDeviceEventSchema>

export const NewPermissionsEventSchema = Type.Object(
  {
    approvedPermissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
      }),
    ),
    requestedPermissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
      }),
    ),
  },
  {
    ref: 'NewPermissionsEvent',
    description: 'An event generated when new permissions are added to an app.',
  },
)

export type NewPermissionsEvent = Static<typeof NewPermissionsEventSchema>

export const ProductApprovalEventSchema = Type.Object(
  {
    approved: Type.Optional(
      Type.Union([Type.Literal('unknown'), Type.Literal('approved'), Type.Literal('unapproved')], {
        description:
          'Whether the product was approved or unapproved. This field will always be present.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'ProductApprovalEvent',
    description: "An event generated when a product's approval status is changed.",
  },
)

export type ProductApprovalEvent = Static<typeof ProductApprovalEventSchema>

export const ProductAvailabilityChangeEventSchema = Type.Object(
  {
    availabilityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('available'),
          Type.Literal('removed'),
          Type.Literal('unpublished'),
        ],
        { description: 'The new state of the product. This field will always be present.' },
      ),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
      }),
    ),
  },
  {
    ref: 'ProductAvailabilityChangeEvent',
    description: "An event generated whenever a product's availability changes.",
  },
)

export type ProductAvailabilityChangeEvent = Static<typeof ProductAvailabilityChangeEventSchema>

export const NotificationSchema = Type.Object(
  {
    appRestrictionsSchemaChangeEvent: Type.Optional(AppRestrictionsSchemaChangeEventSchema),
    appUpdateEvent: Type.Optional(AppUpdateEventSchema),
    deviceReportUpdateEvent: Type.Optional(DeviceReportUpdateEventSchema),
    enterpriseId: Type.Optional(
      Type.String({
        description:
          'The ID of the enterprise for which the notification is sent. This will always be present.',
      }),
    ),
    installFailureEvent: Type.Optional(InstallFailureEventSchema),
    newDeviceEvent: Type.Optional(NewDeviceEventSchema),
    newPermissionsEvent: Type.Optional(NewPermissionsEventSchema),
    notificationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('testNotification'),
          Type.Literal('productApproval'),
          Type.Literal('installFailure'),
          Type.Literal('appUpdate'),
          Type.Literal('newPermissions'),
          Type.Literal('appRestricionsSchemaChange'),
          Type.Literal('productAvailabilityChange'),
          Type.Literal('newDevice'),
          Type.Literal('deviceReportUpdate'),
        ],
        { description: 'Type of the notification.' },
      ),
    ),
    productApprovalEvent: Type.Optional(ProductApprovalEventSchema),
    productAvailabilityChangeEvent: Type.Optional(ProductAvailabilityChangeEventSchema),
    timestampMillis: Type.Optional(
      Type.String({
        description:
          'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
      }),
    ),
  },
  { ref: 'Notification', description: 'A notification of one event relating to an enterprise.' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationSetSchema = Type.Object(
  {
    notification: Type.Optional(
      Type.Array(NotificationSchema, {
        description: 'The notifications received, or empty if no notifications are present.',
      }),
    ),
    notificationSetId: Type.Optional(
      Type.String({
        description:
          'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
      }),
    ),
  },
  {
    ref: 'NotificationSet',
    description:
      'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
  },
)

export type NotificationSet = Static<typeof NotificationSetSchema>

export const PageInfoSchema = Type.Object(
  {
    resultPerPage: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results returned in one page. ! The number of results included in the API response.',
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({ description: 'Index of the first result returned in the current page.' }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'Total number of results available on the backend ! The total number of results in the result set.',
      }),
    ),
  },
  {
    ref: 'PageInfo',
    description:
      'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
  },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const PermissionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A longer description of the Permissions resource, giving more details of what it affects.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the permission.' })),
    permissionId: Type.Optional(
      Type.String({ description: 'An opaque string uniquely identifying the permission.' }),
    ),
  },
  {
    ref: 'Permission',
    description:
      'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const TrackInfoSchema = Type.Object(
  {
    trackAlias: Type.Optional(
      Type.String({
        description:
          'A modifiable name for a track. This is the visible name in the play developer console.',
      }),
    ),
    trackId: Type.Optional(
      Type.String({
        description:
          'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
      }),
    ),
  },
  { ref: 'TrackInfo', description: 'Id to name association of a track.' },
)

export type TrackInfo = Static<typeof TrackInfoSchema>

export const ProductPermissionSchema = Type.Object(
  {
    permissionId: Type.Optional(
      Type.String({ description: 'An opaque string uniquely identifying the permission.' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('required'), Type.Literal('accepted')], {
        description: 'Whether the permission has been accepted or not.',
      }),
    ),
  },
  {
    ref: 'ProductPermission',
    description:
      'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
  },
)

export type ProductPermission = Static<typeof ProductPermissionSchema>

export const ProductSigningCertificateSchema = Type.Object(
  {
    certificateHashSha1: Type.Optional(
      Type.String({
        description:
          'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
      }),
    ),
    certificateHashSha256: Type.Optional(
      Type.String({ description: 'The base64 urlsafe encoded SHA2-256 hash of the certificate.' }),
    ),
  },
  { ref: 'ProductSigningCertificate' },
)

export type ProductSigningCertificate = Static<typeof ProductSigningCertificateSchema>

export const ProductSchema = Type.Object(
  {
    appRestrictionsSchema: Type.Optional(AppRestrictionsSchemaSchema),
    appTracks: Type.Optional(
      Type.Array(TrackInfoSchema, { description: 'The tracks visible to the enterprise.' }),
    ),
    appVersion: Type.Optional(
      Type.Array(AppVersionSchema, {
        description: 'App versions currently available for this product.',
      }),
    ),
    authorName: Type.Optional(
      Type.String({
        description: 'The name of the author of the product (for example, the app developer).',
      }),
    ),
    availableCountries: Type.Optional(
      Type.Array(Type.String(), { description: 'The countries which this app is available in.' }),
    ),
    availableTracks: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('appTrackUnspecified'),
          Type.Literal('production'),
          Type.Literal('beta'),
          Type.Literal('alpha'),
        ]),
        { description: 'Deprecated, use appTracks instead.' },
      ),
    ),
    category: Type.Optional(
      Type.String({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' }),
    ),
    contentRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('ratingUnknown'),
          Type.Literal('all'),
          Type.Literal('preTeen'),
          Type.Literal('teen'),
          Type.Literal('mature'),
        ],
        { description: 'The content rating for this app.' },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'The localized promotional description, if available.' }),
    ),
    detailsUrl: Type.Optional(
      Type.String({
        description: 'A link to the (consumer) Google Play details page for the product.',
      }),
    ),
    distributionChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('publicGoogleHosted'),
          Type.Literal('privateGoogleHosted'),
          Type.Literal('privateSelfHosted'),
        ],
        {
          description:
            'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
        },
      ),
    ),
    features: Type.Optional(
      Type.Array(Type.Union([Type.Literal('featureUnknown'), Type.Literal('vpnApp')]), {
        description: 'Noteworthy features (if any) of this product.',
      }),
    ),
    iconUrl: Type.Optional(
      Type.String({
        description:
          'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
      }),
    ),
    lastUpdatedTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
      }),
    ),
    minAndroidSdkVersion: Type.Optional(
      Type.Integer({ description: 'The minimum Android SDK necessary to run the app.' }),
    ),
    permissions: Type.Optional(
      Type.Array(ProductPermissionSchema, {
        description: 'A list of permissions required by the app.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
      }),
    ),
    productPricing: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('free'),
          Type.Literal('freeWithInAppPurchase'),
          Type.Literal('paid'),
        ],
        {
          description:
            'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
        },
      ),
    ),
    recentChanges: Type.Optional(
      Type.String({ description: 'A description of the recent changes made to the app.' }),
    ),
    requiresContainerApp: Type.Optional(Type.Boolean({ description: 'Deprecated.' })),
    screenshotUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of screenshot links representing the app.',
      }),
    ),
    signingCertificate: Type.Optional(ProductSigningCertificateSchema),
    smallIconUrl: Type.Optional(
      Type.String({
        description:
          'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The name of the product.' })),
    workDetailsUrl: Type.Optional(
      Type.String({
        description:
          'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
      }),
    ),
  },
  {
    ref: 'Product',
    description:
      'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
  },
)

export type Product = Static<typeof ProductSchema>

export const ProductPermissionsSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Array(ProductPermissionSchema, { description: 'The permissions required by the app.' }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
      }),
    ),
  },
  {
    ref: 'ProductPermissions',
    description:
      'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
  },
)

export type ProductPermissions = Static<typeof ProductPermissionsSchema>

export const ProductVisibilitySchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'The product ID to make visible to the user. Required for each item in the productVisibility list.',
      }),
    ),
    trackIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Grants the user visibility to the specified product track(s), identified by trackIds.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('appTrackUnspecified'),
          Type.Literal('production'),
          Type.Literal('beta'),
          Type.Literal('alpha'),
        ]),
        { description: 'Deprecated. Use trackIds instead.' },
      ),
    ),
  },
  { ref: 'ProductVisibility', description: 'A product to be made visible to a user.' },
)

export type ProductVisibility = Static<typeof ProductVisibilitySchema>

export const ProductSetSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of product IDs making up the set of products.',
      }),
    ),
    productSetBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('whitelist'),
          Type.Literal('includeAll'),
          Type.Literal('allApproved'),
        ],
        {
          description:
            'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
        },
      ),
    ),
    productVisibility: Type.Optional(
      Type.Array(ProductVisibilitySchema, {
        description:
          "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
      }),
    ),
  },
  { ref: 'ProductSet', description: 'A set of products.' },
)

export type ProductSet = Static<typeof ProductSetSchema>

export const ProductsApproveRequestSchema = Type.Object(
  {
    approvalUrlInfo: Type.Optional(ApprovalUrlInfoSchema),
    approvedPermissions: Type.Optional(
      Type.Union([Type.Literal('currentPermissionsOnly'), Type.Literal('allPermissions')], {
        description:
          'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
      }),
    ),
  },
  { ref: 'ProductsApproveRequest' },
)

export type ProductsApproveRequest = Static<typeof ProductsApproveRequestSchema>

export const ProductsGenerateApprovalUrlResponseSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description:
          'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
      }),
    ),
  },
  { ref: 'ProductsGenerateApprovalUrlResponse' },
)

export type ProductsGenerateApprovalUrlResponse = Static<
  typeof ProductsGenerateApprovalUrlResponseSchema
>

export const TokenPaginationSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
      }),
    ),
    previousPageToken: Type.Optional(Type.String()),
  },
  {
    ref: 'TokenPagination',
    description:
      'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
  },
)

export type TokenPagination = Static<typeof TokenPaginationSchema>

export const ProductsListResponseSchema = Type.Object(
  {
    pageInfo: Type.Optional(PageInfoSchema),
    product: Type.Optional(
      Type.Array(ProductSchema, {
        description:
          'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
      }),
    ),
    tokenPagination: Type.Optional(TokenPaginationSchema),
  },
  { ref: 'ProductsListResponse' },
)

export type ProductsListResponse = Static<typeof ProductsListResponseSchema>

export const ServiceAccountKeySchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
      }),
    ),
    publicData: Type.Optional(
      Type.String({
        description:
          'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('googleCredentials'), Type.Literal('pkcs12')], {
        description: 'The file format of the generated key data.',
      }),
    ),
  },
  {
    ref: 'ServiceAccountKey',
    description: 'Credentials that can be used to authenticate as a service account.',
  },
)

export type ServiceAccountKey = Static<typeof ServiceAccountKeySchema>

export const ServiceAccountSchema = Type.Object(
  {
    key: Type.Optional(ServiceAccountKeySchema),
    name: Type.Optional(
      Type.String({
        description:
          'The account name of the service account, in the form of an email address. Assigned by the server.',
      }),
    ),
  },
  {
    ref: 'ServiceAccount',
    description:
      'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
  },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const ServiceAccountKeysListResponseSchema = Type.Object(
  {
    serviceAccountKey: Type.Optional(
      Type.Array(ServiceAccountKeySchema, { description: 'The service account credentials.' }),
    ),
  },
  { ref: 'ServiceAccountKeysListResponse' },
)

export type ServiceAccountKeysListResponse = Static<typeof ServiceAccountKeysListResponseSchema>

export const SignupInfoSchema = Type.Object(
  {
    completionToken: Type.Optional(
      Type.String({
        description:
          'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Deprecated.' })),
    url: Type.Optional(
      Type.String({
        description:
          'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
      }),
    ),
  },
  {
    ref: 'SignupInfo',
    description:
      'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
  },
)

export type SignupInfo = Static<typeof SignupInfoSchema>

export const StoreClusterSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
      }),
    ),
    name: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      }),
    ),
    orderInPage: Type.Optional(
      Type.String({
        description:
          "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
      }),
    ),
    productId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
      }),
    ),
  },
  {
    ref: 'StoreCluster',
    description:
      'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
  },
)

export type StoreCluster = Static<typeof StoreClusterSchema>

export const StoreLayoutSchema = Type.Object(
  {
    homepageId: Type.Optional(
      Type.String({
        description:
          'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
      }),
    ),
    storeLayoutType: Type.Optional(
      Type.Union([Type.Literal('unknown'), Type.Literal('basic'), Type.Literal('custom')], {
        description:
          'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
      }),
    ),
  },
  {
    ref: 'StoreLayout',
    description:
      'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
  },
)

export type StoreLayout = Static<typeof StoreLayoutSchema>

export const StoreLayoutClustersListResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Array(StoreClusterSchema, { description: 'A store cluster of an enterprise.' }),
    ),
  },
  { ref: 'StoreLayoutClustersListResponse' },
)

export type StoreLayoutClustersListResponse = Static<typeof StoreLayoutClustersListResponseSchema>

export const StorePageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
      }),
    ),
    link: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
      }),
    ),
    name: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description:
          'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
      }),
    ),
  },
  {
    ref: 'StorePage',
    description:
      'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
  },
)

export type StorePage = Static<typeof StorePageSchema>

export const StoreLayoutPagesListResponseSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Array(StorePageSchema, { description: 'A store page of an enterprise.' }),
    ),
  },
  { ref: 'StoreLayoutPagesListResponse' },
)

export type StoreLayoutPagesListResponse = Static<typeof StoreLayoutPagesListResponseSchema>

export const UsersListResponseSchema = Type.Object(
  { user: Type.Optional(Type.Array(UserSchema, { description: 'A user of an enterprise.' })) },
  { ref: 'UsersListResponse' },
)

export type UsersListResponse = Static<typeof UsersListResponseSchema>

export const WebAppIconSchema = Type.Object(
  {
    imageData: Type.Optional(
      Type.String({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      }),
    ),
  },
  { ref: 'WebAppIcon', description: 'Icon for a web app.' },
)

export type WebAppIcon = Static<typeof WebAppIconSchema>

export const WebAppSchema = Type.Object(
  {
    displayMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('displayModeUnspecified'),
          Type.Literal('minimalUi'),
          Type.Literal('standalone'),
          Type.Literal('fullScreen'),
        ],
        {
          description:
            'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
        },
      ),
    ),
    icons: Type.Optional(
      Type.Array(WebAppIconSchema, {
        description:
          'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
      }),
    ),
    isPublished: Type.Optional(
      Type.Boolean({
        description: 'A flag whether the app has been published to the Play store yet.',
      }),
    ),
    startUrl: Type.Optional(
      Type.String({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      }),
    ),
    versionCode: Type.Optional(
      Type.String({
        description:
          'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      }),
    ),
    webAppId: Type.Optional(
      Type.String({
        description:
          'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
      }),
    ),
  },
  {
    ref: 'WebApp',
    description:
      "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
  },
)

export type WebApp = Static<typeof WebAppSchema>

export const WebAppsListResponseSchema = Type.Object(
  {
    webApp: Type.Optional(
      Type.Array(WebAppSchema, { description: 'The manifest describing a web app.' }),
    ),
  },
  { ref: 'WebAppsListResponse' },
)

export type WebAppsListResponse = Static<typeof WebAppsListResponseSchema>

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
