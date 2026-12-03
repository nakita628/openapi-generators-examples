import { t } from 'elysia'

export const GoogleAutoSchema = t.Object(
  {},
  {
    description:
      'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
  },
)

export const AccountSchema = t.Object(
  { googleAuto: t.Optional(GoogleAutoSchema) },
  { description: 'Identifies an account and how to log into it.' },
)

export const AndroidDeviceSchema = t.Object(
  {
    androidModelId: t.Optional(
      t.String({
        description:
          'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    androidVersionId: t.Optional(
      t.String({
        description:
          'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientation: t.Optional(
      t.String({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  { description: 'A single Android device.' },
)

export const PerAndroidVersionInfoSchema = t.Object(
  {
    deviceCapacity: t.Optional(
      t.UnionEnum(
        [
          'DEVICE_CAPACITY_UNSPECIFIED',
          'DEVICE_CAPACITY_HIGH',
          'DEVICE_CAPACITY_MEDIUM',
          'DEVICE_CAPACITY_LOW',
          'DEVICE_CAPACITY_NONE',
        ],
        { description: 'The number of online devices for an Android version.', default: undefined },
      ),
    ),
    versionId: t.Optional(t.String({ description: 'An Android version.' })),
  },
  { description: 'A version-specific information of an Android model.' },
)

export const AndroidModelSchema = t.Object(
  {
    brand: t.Optional(
      t.String({
        description: 'The company that this device is branded with. Example: "Google", "Samsung".',
      }),
    ),
    codename: t.Optional(
      t.String({
        description:
          'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
      }),
    ),
    form: t.Optional(
      t.UnionEnum(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR'], {
        description: 'Whether this device is virtual or physical.',
        default: undefined,
      }),
    ),
    formFactor: t.Optional(
      t.UnionEnum(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE'], {
        description: 'Whether this device is a phone, tablet, wearable, etc.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      }),
    ),
    lowFpsVideoRecording: t.Optional(
      t.Boolean({
        description:
          'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
      }),
    ),
    manufacturer: t.Optional(t.String({ description: 'The manufacturer of this device.' })),
    name: t.Optional(
      t.String({
        description:
          'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
      }),
    ),
    perVersionInfo: t.Optional(
      t.Array(PerAndroidVersionInfoSchema, {
        description: 'Version-specific information of an Android model.',
      }),
    ),
    screenDensity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen density in DPI. This corresponds to ro.sf.lcd_density',
      }),
    ),
    screenX: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen size in the horizontal (X) dimension measured in pixels.',
      }),
    ),
    screenY: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen size in the vertical (Y) dimension measured in pixels.',
      }),
    ),
    supportedAbis: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
      }),
    ),
    supportedVersionIds: t.Optional(
      t.Array(t.String(), { description: 'The set of Android versions this device supports.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
    thumbnailUrl: t.Optional(
      t.String({ description: 'URL of a thumbnail image (photo) of the device.' }),
    ),
  },
  { description: 'A description of an Android device tests may be run on.' },
)

export const LocaleSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The id for this locale. Example: "en_US".' })),
    name: t.Optional(
      t.String({
        description: 'A human-friendly name for this language/locale. Example: "English".',
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Tags for this dimension. Example: "default".' }),
    ),
  },
  { description: 'A location/region designation for language.' },
)

export const OrientationSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The id for this orientation. Example: "portrait".' })),
    name: t.Optional(
      t.String({ description: 'A human-friendly name for this orientation. Example: "portrait".' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Tags for this dimension. Example: "default".' }),
    ),
  },
  { description: 'Screen orientation of the device.' },
)

export const AndroidRuntimeConfigurationSchema = t.Object(
  {
    locales: t.Optional(t.Array(LocaleSchema, { description: 'The set of available locales.' })),
    orientations: t.Optional(
      t.Array(OrientationSchema, { description: 'The set of available orientations.' }),
    ),
  },
  { description: 'Android configuration that can be selected at the time a test is run.' },
)

export const DistributionSchema = t.Object(
  {
    marketShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Output only. The estimated fraction (0-1) of the total market with this configuration.',
      }),
    ),
    measurementTime: t.Optional(
      t.String({ description: 'Output only. The time this distribution was measured.' }),
    ),
  },
  {
    description:
      'Data about the relative number of devices running a given configuration of the Android platform.',
  },
)

export const DateSchema = t.Object(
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

export const AndroidVersionSchema = t.Object(
  {
    apiLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The API level for this Android version. Examples: 18, 19.',
      }),
    ),
    codeName: t.Optional(
      t.String({
        description: 'The code name for this Android version. Examples: "JellyBean", "KitKat".',
      }),
    ),
    distribution: t.Optional(DistributionSchema),
    id: t.Optional(
      t.String({
        description:
          'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
      }),
    ),
    releaseDate: t.Optional(DateSchema),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
    versionString: t.Optional(
      t.String({
        description:
          'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
      }),
    ),
  },
  { description: 'A version of the Android OS.' },
)

export const AndroidDeviceCatalogSchema = t.Object(
  {
    models: t.Optional(
      t.Array(AndroidModelSchema, { description: 'The set of supported Android device models.' }),
    ),
    runtimeConfiguration: t.Optional(AndroidRuntimeConfigurationSchema),
    versions: t.Optional(
      t.Array(AndroidVersionSchema, { description: 'The set of supported Android OS versions.' }),
    ),
  },
  { description: 'The currently supported Android devices.' },
)

export const AndroidDeviceListSchema = t.Object(
  {
    androidDevices: t.Optional(
      t.Array(AndroidDeviceSchema, { description: 'Required. A list of Android devices.' }),
    ),
  },
  { description: 'A list of Android device configurations in which the test is to be executed.' },
)

export const FileReferenceSchema = t.Object(
  {
    gcsPath: t.Optional(
      t.String({
        description:
          'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
      }),
    ),
  },
  { description: 'A reference to a file, used for user inputs.' },
)

export const AppBundleSchema = t.Object(
  { bundleLocation: t.Optional(FileReferenceSchema) },
  {
    description:
      'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
  },
)

export const TestTargetsForShardSchema = t.Object(
  {
    testTargets: t.Optional(
      t.Array(t.String(), {
        description:
          'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
      }),
    ),
  },
  { description: 'Test targets for a shard.' },
)

export const ManualShardingSchema = t.Object(
  {
    testTargetsForShard: t.Optional(
      t.Array(TestTargetsForShardSchema, {
        description:
          'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      }),
    ),
  },
  {
    description:
      'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
  },
)

export const UniformShardingSchema = t.Object(
  {
    numShards: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      }),
    ),
  },
  {
    description:
      'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
  },
)

export const ShardingOptionSchema = t.Object(
  {
    manualSharding: t.Optional(ManualShardingSchema),
    uniformSharding: t.Optional(UniformShardingSchema),
  },
  { description: 'Options for enabling sharding.' },
)

export const AndroidInstrumentationTestSchema = t.Object(
  {
    appApk: t.Optional(FileReferenceSchema),
    appBundle: t.Optional(AppBundleSchema),
    appPackageId: t.Optional(
      t.String({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      }),
    ),
    orchestratorOption: t.Optional(
      t.UnionEnum(
        ['ORCHESTRATOR_OPTION_UNSPECIFIED', 'USE_ORCHESTRATOR', 'DO_NOT_USE_ORCHESTRATOR'],
        {
          description:
            'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
          default: undefined,
        },
      ),
    ),
    shardingOption: t.Optional(ShardingOptionSchema),
    testApk: t.Optional(FileReferenceSchema),
    testPackageId: t.Optional(
      t.String({
        description:
          "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
      }),
    ),
    testRunnerClass: t.Optional(
      t.String({
        description:
          "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
      }),
    ),
    testTargets: t.Optional(
      t.Array(t.String(), {
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      }),
    ),
  },
  {
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
  },
)

export const AndroidMatrixSchema = t.Object(
  {
    androidModelIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    androidVersionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locales: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientations: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  {
    description:
      'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
  },
)

export const RoboDirectiveSchema = t.Object(
  {
    actionType: t.Optional(
      t.UnionEnum(['ACTION_TYPE_UNSPECIFIED', 'SINGLE_CLICK', 'ENTER_TEXT', 'IGNORE'], {
        description:
          'Required. The type of action that Robo should perform on the specified element.',
        default: undefined,
      }),
    ),
    inputText: t.Optional(
      t.String({
        description:
          'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
      }),
    ),
  },
  {
    description:
      'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
  },
)

export const LauncherActivityIntentSchema = t.Object(
  {},
  { description: 'Specifies an intent that starts the main launcher activity.' },
)

export const StartActivityIntentSchema = t.Object(
  {
    action: t.Optional(t.String({ description: 'Action name. Required for START_ACTIVITY.' })),
    categories: t.Optional(
      t.Array(t.String(), { description: 'Intent categories to set on the intent.' }),
    ),
    uri: t.Optional(t.String({ description: 'URI for the action.' })),
  },
  { description: 'A starting intent specified by an action, uri, and categories.' },
)

export const RoboStartingIntentSchema = t.Object(
  {
    launcherActivity: t.Optional(LauncherActivityIntentSchema),
    startActivity: t.Optional(StartActivityIntentSchema),
    timeout: t.Optional(t.String({ description: 'Timeout in seconds for each intent.' })),
  },
  { description: 'Message for specifying the start activities to crawl.' },
)

export const AndroidRoboTestSchema = t.Object(
  {
    appApk: t.Optional(FileReferenceSchema),
    appBundle: t.Optional(AppBundleSchema),
    appInitialActivity: t.Optional(
      t.String({ description: 'The initial activity that should be used to start the app.' }),
    ),
    appPackageId: t.Optional(
      t.String({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      }),
    ),
    maxDepth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
      }),
    ),
    maxSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The max number of steps Robo can execute. Default is no limit.',
      }),
    ),
    roboDirectives: t.Optional(
      t.Array(RoboDirectiveSchema, {
        description:
          'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
      }),
    ),
    roboMode: t.Optional(
      t.UnionEnum(['ROBO_MODE_UNSPECIFIED', 'ROBO_VERSION_1', 'ROBO_VERSION_2'], {
        description:
          'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
        default: undefined,
      }),
    ),
    roboScript: t.Optional(FileReferenceSchema),
    startingIntents: t.Optional(
      t.Array(RoboStartingIntentSchema, {
        description:
          'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
      }),
    ),
  },
  {
    description:
      'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
  },
)

export const AndroidTestLoopSchema = t.Object(
  {
    appApk: t.Optional(FileReferenceSchema),
    appBundle: t.Optional(AppBundleSchema),
    appPackageId: t.Optional(
      t.String({
        description:
          "The java package for the application under test. The default is determined by examining the application's manifest.",
      }),
    ),
    scenarioLabels: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
      }),
    ),
    scenarios: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
      }),
    ),
  },
  {
    description:
      'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
  },
)

export const ApkSchema = t.Object(
  {
    location: t.Optional(FileReferenceSchema),
    packageName: t.Optional(
      t.String({
        description:
          "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
      }),
    ),
  },
  { description: 'An Android package file to install.' },
)

export const IntentFilterSchema = t.Object(
  {
    actionNames: t.Optional(
      t.Array(t.String(), { description: 'The android:name value of the tag.' }),
    ),
    categoryNames: t.Optional(
      t.Array(t.String(), { description: 'The android:name value of the tag.' }),
    ),
    mimeType: t.Optional(t.String({ description: 'The android:mimeType value of the tag.' })),
  },
  {
    description:
      'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
  },
)

export const MetadataSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The android:name value' })),
    value: t.Optional(t.String({ description: 'The android:value value' })),
  },
  {
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
  },
)

export const UsesFeatureSchema = t.Object(
  {
    isRequired: t.Optional(t.Boolean({ description: 'The android:required value' })),
    name: t.Optional(t.String({ description: 'The android:name value' })),
  },
  {
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
  },
)

export const ApkManifestSchema = t.Object(
  {
    applicationLabel: t.Optional(
      t.String({ description: 'User-readable name for the application.' }),
    ),
    intentFilters: t.Optional(t.Array(IntentFilterSchema)),
    maxSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum API level on which the application is designed to run.',
      }),
    ),
    metadata: t.Optional(
      t.Array(MetadataSchema, { description: 'Meta-data tags defined in the manifest.' }),
    ),
    minSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum API level required for the application to run.',
      }),
    ),
    packageName: t.Optional(
      t.String({
        description: 'Full Java-style package name for this application, e.g. "com.example.foo".',
      }),
    ),
    targetSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the API Level on which the application is designed to run.',
      }),
    ),
    usesFeature: t.Optional(
      t.Array(UsesFeatureSchema, { description: 'Feature usage tags defined in the manifest.' }),
    ),
    usesPermission: t.Optional(
      t.Array(t.String(), { description: 'Permissions declared to be used by the application' }),
    ),
    versionCode: t.Optional(
      t.String({ description: 'Version number used internally by the app.' }),
    ),
    versionName: t.Optional(t.String({ description: 'Version number shown to users.' })),
  },
  {
    description:
      'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
  },
)

export const ApkDetailSchema = t.Object(
  { apkManifest: t.Optional(ApkManifestSchema) },
  {
    description:
      'Android application details based on application manifest and apk archive contents.',
  },
)

export const CancelTestMatrixResponseSchema = t.Object(
  {
    testState: t.Optional(
      t.UnionEnum(
        [
          'TEST_STATE_UNSPECIFIED',
          'VALIDATING',
          'PENDING',
          'RUNNING',
          'FINISHED',
          'ERROR',
          'UNSUPPORTED_ENVIRONMENT',
          'INCOMPATIBLE_ENVIRONMENT',
          'INCOMPATIBLE_ARCHITECTURE',
          'CANCELLED',
          'INVALID',
        ],
        {
          description:
            'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Response containing the current state of the specified test matrix.' },
)

export const ClientInfoDetailSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Required. The key of detailed client information.' })),
    value: t.Optional(
      t.String({ description: 'Required. The value of detailed client information.' }),
    ),
  },
  {
    description:
      "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
  },
)

export const ClientInfoSchema = t.Object(
  {
    clientInfoDetails: t.Optional(
      t.Array(ClientInfoDetailSchema, {
        description: 'The list of detailed information about client.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. Client name, such as gcloud.' })),
  },
  { description: 'Information about the client which invoked the test.' },
)

export const ObbFileSchema = t.Object(
  {
    obb: t.Optional(FileReferenceSchema),
    obbFileName: t.Optional(
      t.String({
        description:
          'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
      }),
    ),
  },
  { description: 'An opaque binary blob file to install on the device before the test starts.' },
)

export const RegularFileSchema = t.Object(
  {
    content: t.Optional(FileReferenceSchema),
    devicePath: t.Optional(
      t.String({
        description:
          'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
      }),
    ),
  },
  { description: 'A file or directory to install on the device before the test starts.' },
)

export const DeviceFileSchema = t.Object(
  { obbFile: t.Optional(ObbFileSchema), regularFile: t.Optional(RegularFileSchema) },
  { description: 'A single device file description.' },
)

export const DeviceIpBlockSchema = t.Object(
  {
    addedDate: t.Optional(DateSchema),
    block: t.Optional(
      t.String({ description: 'An IP address block in CIDR notation eg: 34.68.194.64/29' }),
    ),
    form: t.Optional(
      t.UnionEnum(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR'], {
        description: 'Whether this block is used by physical or virtual devices',
        default: undefined,
      }),
    ),
  },
  { description: 'A single device IP block' },
)

export const DeviceIpBlockCatalogSchema = t.Object(
  {
    ipBlocks: t.Optional(
      t.Array(DeviceIpBlockSchema, {
        description: 'The device IP blocks used by Firebase Test Lab',
      }),
    ),
  },
  { description: 'List of IP blocks used by the Firebase Test Lab' },
)

export const IosDeviceSchema = t.Object(
  {
    iosModelId: t.Optional(
      t.String({
        description:
          'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    iosVersionId: t.Optional(
      t.String({
        description:
          'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locale: t.Optional(
      t.String({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientation: t.Optional(
      t.String({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  { description: 'A single iOS device.' },
)

export const EnvironmentSchema = t.Object(
  { androidDevice: t.Optional(AndroidDeviceSchema), iosDevice: t.Optional(IosDeviceSchema) },
  { description: 'The environment in which the test is run.' },
)

export const IosDeviceListSchema = t.Object(
  {
    iosDevices: t.Optional(
      t.Array(IosDeviceSchema, { description: 'Required. A list of iOS devices.' }),
    ),
  },
  { description: 'A list of iOS device configurations in which the test is to be executed.' },
)

export const EnvironmentMatrixSchema = t.Object(
  {
    androidDeviceList: t.Optional(AndroidDeviceListSchema),
    androidMatrix: t.Optional(AndroidMatrixSchema),
    iosDeviceList: t.Optional(IosDeviceListSchema),
  },
  { description: 'The matrix of environments in which the test is to be executed.' },
)

export const EnvironmentVariableSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key for the environment variable.' })),
    value: t.Optional(t.String({ description: 'Value for the environment variable.' })),
  },
  { description: 'A key-value pair passed as an environment variable to the test.' },
)

export const GetApkDetailsResponseSchema = t.Object(
  { apkDetail: t.Optional(ApkDetailSchema) },
  { description: 'Response containing the details of the specified Android application APK.' },
)

export const GoogleCloudStorageSchema = t.Object(
  {
    gcsPath: t.Optional(
      t.String({
        description:
          'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
      }),
    ),
  },
  { description: 'A storage location within Google cloud storage (GCS).' },
)

export const PerIosVersionInfoSchema = t.Object(
  {
    deviceCapacity: t.Optional(
      t.UnionEnum(
        [
          'DEVICE_CAPACITY_UNSPECIFIED',
          'DEVICE_CAPACITY_HIGH',
          'DEVICE_CAPACITY_MEDIUM',
          'DEVICE_CAPACITY_LOW',
          'DEVICE_CAPACITY_NONE',
        ],
        { description: 'The number of online devices for an iOS version.', default: undefined },
      ),
    ),
    versionId: t.Optional(t.String({ description: 'An iOS version.' })),
  },
  { description: 'A version-specific information of an iOS model.' },
)

export const IosModelSchema = t.Object(
  {
    deviceCapabilities: t.Optional(
      t.Array(t.String(), {
        description:
          'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
      }),
    ),
    formFactor: t.Optional(
      t.UnionEnum(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE'], {
        description: 'Whether this device is a phone, tablet, wearable, etc.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
      }),
    ),
    perVersionInfo: t.Optional(
      t.Array(PerIosVersionInfoSchema, {
        description: 'Version-specific information of an iOS model.',
      }),
    ),
    screenDensity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen density in DPI.',
      }),
    ),
    screenX: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen size in the horizontal (X) dimension measured in pixels.',
      }),
    ),
    screenY: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Screen size in the vertical (Y) dimension measured in pixels.',
      }),
    ),
    supportedVersionIds: t.Optional(
      t.Array(t.String(), {
        description: 'The set of iOS major software versions this device supports.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
  },
  { description: 'A description of an iOS device tests may be run on.' },
)

export const IosRuntimeConfigurationSchema = t.Object(
  {
    locales: t.Optional(t.Array(LocaleSchema, { description: 'The set of available locales.' })),
    orientations: t.Optional(
      t.Array(OrientationSchema, { description: 'The set of available orientations.' }),
    ),
  },
  { description: 'iOS configuration that can be selected at the time a test is run.' },
)

export const IosVersionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
      }),
    ),
    majorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer representing the major iOS version. Examples: "8", "9".',
      }),
    ),
    minorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer representing the minor iOS version. Examples: "1", "2".',
      }),
    ),
    supportedXcodeVersionIds: t.Optional(
      t.Array(t.String(), { description: 'The available Xcode versions for this version.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
  },
  { description: 'An iOS version.' },
)

export const XcodeVersionSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(t.String(), { description: 'Tags for this Xcode version. Example: "default".' }),
    ),
    version: t.Optional(t.String({ description: 'The id for this version. Example: "9.2".' })),
  },
  { description: 'An Xcode version that an iOS version is compatible with.' },
)

export const IosDeviceCatalogSchema = t.Object(
  {
    models: t.Optional(
      t.Array(IosModelSchema, { description: 'The set of supported iOS device models.' }),
    ),
    runtimeConfiguration: t.Optional(IosRuntimeConfigurationSchema),
    versions: t.Optional(
      t.Array(IosVersionSchema, { description: 'The set of supported iOS software versions.' }),
    ),
    xcodeVersions: t.Optional(
      t.Array(XcodeVersionSchema, { description: 'The set of supported Xcode versions.' }),
    ),
  },
  { description: 'The currently supported iOS devices.' },
)

export const IosDeviceFileSchema = t.Object(
  {
    bundleId: t.Optional(
      t.String({
        description:
          'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
      }),
    ),
    content: t.Optional(FileReferenceSchema),
    devicePath: t.Optional(
      t.String({
        description: "Location of the file on the device, inside the app's sandboxed filesystem",
      }),
    ),
  },
  { description: 'A file or directory to install on the device before the test starts.' },
)

export const IosTestLoopSchema = t.Object(
  {
    appBundleId: t.Optional(
      t.String({ description: 'Output only. The bundle id for the application under test.' }),
    ),
    appIpa: t.Optional(FileReferenceSchema),
    scenarios: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
      }),
    ),
  },
  {
    description:
      'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
  },
)

export const IosTestSetupSchema = t.Object(
  {
    additionalIpas: t.Optional(
      t.Array(FileReferenceSchema, {
        description: 'iOS apps to install in addition to those being directly tested.',
      }),
    ),
    networkProfile: t.Optional(
      t.String({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      }),
    ),
    pullDirectories: t.Optional(
      t.Array(IosDeviceFileSchema, {
        description:
          "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
      }),
    ),
    pushFiles: t.Optional(
      t.Array(IosDeviceFileSchema, {
        description: 'List of files to push to the device before starting the test.',
      }),
    ),
  },
  { description: 'A description of how to set up an iOS device prior to running the test.' },
)

export const IosXcTestSchema = t.Object(
  {
    appBundleId: t.Optional(
      t.String({ description: 'Output only. The bundle id for the application under test.' }),
    ),
    testSpecialEntitlements: t.Optional(
      t.Boolean({
        description:
          'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
      }),
    ),
    testsZip: t.Optional(FileReferenceSchema),
    xcodeVersion: t.Optional(
      t.String({
        description:
          'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
      }),
    ),
    xctestrun: t.Optional(FileReferenceSchema),
  },
  {
    description:
      'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
  },
)

export const TrafficRuleSchema = t.Object(
  {
    bandwidth: t.Optional(t.Number({ format: 'float', description: 'Bandwidth in kbits/second.' })),
    burst: t.Optional(t.Number({ format: 'float', description: 'Burst size in kbits.' })),
    delay: t.Optional(t.String({ description: 'Packet delay, must be >= 0.' })),
    packetDuplicationRatio: t.Optional(
      t.Number({ format: 'float', description: 'Packet duplication ratio (0.0 - 1.0).' }),
    ),
    packetLossRatio: t.Optional(
      t.Number({ format: 'float', description: 'Packet loss ratio (0.0 - 1.0).' }),
    ),
  },
  { description: 'Network emulation parameters.' },
)

export const NetworkConfigurationSchema = t.Object({
  downRule: t.Optional(TrafficRuleSchema),
  id: t.Optional(
    t.String({ description: 'The unique opaque id for this network traffic configuration.' }),
  ),
  upRule: t.Optional(TrafficRuleSchema),
})

export const NetworkConfigurationCatalogSchema = t.Object({
  configurations: t.Optional(t.Array(NetworkConfigurationSchema)),
})

export const ProvidedSoftwareCatalogSchema = t.Object(
  {
    androidxOrchestratorVersion: t.Optional(
      t.String({
        description:
          'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
      }),
    ),
    orchestratorVersion: t.Optional(
      t.String({
        description:
          'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
      }),
    ),
  },
  { description: 'The currently provided software environment on the devices under test.' },
)

export const ToolResultsExecutionSchema = t.Object(
  {
    executionId: t.Optional(t.String({ description: 'Output only. A tool results execution ID.' })),
    historyId: t.Optional(t.String({ description: 'Output only. A tool results history ID.' })),
    projectId: t.Optional(
      t.String({
        description: 'Output only. The cloud project that owns the tool results execution.',
      }),
    ),
  },
  {
    description:
      'Represents a tool results execution resource. This has the results of a TestMatrix.',
  },
)

export const ToolResultsHistorySchema = t.Object(
  {
    historyId: t.Optional(t.String({ description: 'Required. A tool results history ID.' })),
    projectId: t.Optional(
      t.String({ description: 'Required. The cloud project that owns the tool results history.' }),
    ),
  },
  { description: 'Represents a tool results history resource.' },
)

export const ResultStorageSchema = t.Object(
  {
    googleCloudStorage: t.Optional(GoogleCloudStorageSchema),
    resultsUrl: t.Optional(
      t.String({ description: 'Output only. URL to the results in the Firebase Web Console.' }),
    ),
    toolResultsExecution: t.Optional(ToolResultsExecutionSchema),
    toolResultsHistory: t.Optional(ToolResultsHistorySchema),
  },
  { description: 'Locations where the results of running the test are stored.' },
)

export const ShardSchema = t.Object(
  {
    numShards: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The total number of shards.',
      }),
    ),
    shardIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The index of the shard among all the shards.',
      }),
    ),
    testTargetsForShard: t.Optional(TestTargetsForShardSchema),
  },
  { description: 'Output only. Details about the shard.' },
)

export const SystraceSetupSchema = t.Object({
  durationSeconds: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
    }),
  ),
})

export const TestDetailsSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        description:
          'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
      }),
    ),
    progressMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
      }),
    ),
  },
  { description: 'Additional details about the progress of the running test.' },
)

export const TestEnvironmentCatalogSchema = t.Object(
  {
    androidDeviceCatalog: t.Optional(AndroidDeviceCatalogSchema),
    deviceIpBlockCatalog: t.Optional(DeviceIpBlockCatalogSchema),
    iosDeviceCatalog: t.Optional(IosDeviceCatalogSchema),
    networkConfigurationCatalog: t.Optional(NetworkConfigurationCatalogSchema),
    softwareCatalog: t.Optional(ProvidedSoftwareCatalogSchema),
  },
  { description: 'A description of a test environment.' },
)

export const TestSetupSchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    additionalApks: t.Optional(
      t.Array(ApkSchema, {
        description:
          'APKs to install in addition to those being directly tested. Currently capped at 100.',
      }),
    ),
    directoriesToPull: t.Optional(
      t.Array(t.String(), {
        description:
          'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
      }),
    ),
    dontAutograntPermissions: t.Optional(
      t.Boolean({
        description: 'Whether to prevent all runtime permissions to be granted at app install',
      }),
    ),
    environmentVariables: t.Optional(
      t.Array(EnvironmentVariableSchema, {
        description:
          'Environment variables to set for the test (only applicable for instrumentation tests).',
      }),
    ),
    filesToPush: t.Optional(
      t.Array(DeviceFileSchema, {
        description: 'List of files to push to the device before starting the test.',
      }),
    ),
    networkProfile: t.Optional(
      t.String({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      }),
    ),
    systrace: t.Optional(SystraceSetupSchema),
  },
  { description: 'A description of how to set up the Android device prior to running the test.' },
)

export const TestSpecificationSchema = t.Object(
  {
    androidInstrumentationTest: t.Optional(AndroidInstrumentationTestSchema),
    androidRoboTest: t.Optional(AndroidRoboTestSchema),
    androidTestLoop: t.Optional(AndroidTestLoopSchema),
    disablePerformanceMetrics: t.Optional(
      t.Boolean({
        description: 'Disables performance metrics recording. May reduce test latency.',
      }),
    ),
    disableVideoRecording: t.Optional(
      t.Boolean({ description: 'Disables video recording. May reduce test latency.' }),
    ),
    iosTestLoop: t.Optional(IosTestLoopSchema),
    iosTestSetup: t.Optional(IosTestSetupSchema),
    iosXcTest: t.Optional(IosXcTestSchema),
    testSetup: t.Optional(TestSetupSchema),
    testTimeout: t.Optional(
      t.String({
        description:
          'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
      }),
    ),
  },
  { description: 'A description of how to run the test.' },
)

export const ToolResultsStepSchema = t.Object(
  {
    executionId: t.Optional(t.String({ description: 'Output only. A tool results execution ID.' })),
    historyId: t.Optional(t.String({ description: 'Output only. A tool results history ID.' })),
    projectId: t.Optional(
      t.String({ description: 'Output only. The cloud project that owns the tool results step.' }),
    ),
    stepId: t.Optional(t.String({ description: 'Output only. A tool results step ID.' })),
  },
  {
    description:
      'Represents a tool results step resource. This has the results of a TestExecution.',
  },
)

export const TestExecutionSchema = t.Object(
  {
    environment: t.Optional(EnvironmentSchema),
    id: t.Optional(t.String({ description: 'Output only. Unique id set by the service.' })),
    matrixId: t.Optional(
      t.String({ description: 'Output only. Id of the containing TestMatrix.' }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Output only. The cloud project that owns the test execution.' }),
    ),
    shard: t.Optional(ShardSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'TEST_STATE_UNSPECIFIED',
          'VALIDATING',
          'PENDING',
          'RUNNING',
          'FINISHED',
          'ERROR',
          'UNSUPPORTED_ENVIRONMENT',
          'INCOMPATIBLE_ENVIRONMENT',
          'INCOMPATIBLE_ARCHITECTURE',
          'CANCELLED',
          'INVALID',
        ],
        {
          description:
            'Output only. Indicates the current progress of the test execution (e.g., FINISHED).',
          default: undefined,
        },
      ),
    ),
    testDetails: t.Optional(TestDetailsSchema),
    testSpecification: t.Optional(TestSpecificationSchema),
    timestamp: t.Optional(
      t.String({ description: 'Output only. The time this test execution was initially created.' }),
    ),
    toolResultsStep: t.Optional(ToolResultsStepSchema),
  },
  { description: 'A single test executed in a single environment.' },
)

export const TestMatrixSchema = t.Object(
  {
    clientInfo: t.Optional(ClientInfoSchema),
    environmentMatrix: t.Optional(EnvironmentMatrixSchema),
    failFast: t.Optional(
      t.Boolean({
        description:
          'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
      }),
    ),
    flakyTestAttempts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
      }),
    ),
    invalidMatrixDetails: t.Optional(
      t.UnionEnum(
        [
          'INVALID_MATRIX_DETAILS_UNSPECIFIED',
          'DETAILS_UNAVAILABLE',
          'MALFORMED_APK',
          'MALFORMED_TEST_APK',
          'NO_MANIFEST',
          'NO_PACKAGE_NAME',
          'INVALID_PACKAGE_NAME',
          'TEST_SAME_AS_APP',
          'NO_INSTRUMENTATION',
          'NO_SIGNATURE',
          'INSTRUMENTATION_ORCHESTRATOR_INCOMPATIBLE',
          'NO_TEST_RUNNER_CLASS',
          'NO_LAUNCHER_ACTIVITY',
          'FORBIDDEN_PERMISSIONS',
          'INVALID_ROBO_DIRECTIVES',
          'INVALID_RESOURCE_NAME',
          'INVALID_DIRECTIVE_ACTION',
          'TEST_LOOP_INTENT_FILTER_NOT_FOUND',
          'SCENARIO_LABEL_NOT_DECLARED',
          'SCENARIO_LABEL_MALFORMED',
          'SCENARIO_NOT_DECLARED',
          'DEVICE_ADMIN_RECEIVER',
          'MALFORMED_XC_TEST_ZIP',
          'BUILT_FOR_IOS_SIMULATOR',
          'NO_TESTS_IN_XC_TEST_ZIP',
          'USE_DESTINATION_ARTIFACTS',
          'TEST_NOT_APP_HOSTED',
          'PLIST_CANNOT_BE_PARSED',
          'TEST_ONLY_APK',
          'MALFORMED_IPA',
          'MISSING_URL_SCHEME',
          'MALFORMED_APP_BUNDLE',
          'NO_CODE_APK',
          'INVALID_INPUT_APK',
          'INVALID_APK_PREVIEW_SDK',
          'MATRIX_TOO_LARGE',
          'TEST_QUOTA_EXCEEDED',
          'SERVICE_NOT_ACTIVATED',
          'UNKNOWN_PERMISSION_ERROR',
        ],
        {
          description:
            'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
          default: undefined,
        },
      ),
    ),
    outcomeSummary: t.Optional(
      t.UnionEnum(
        ['OUTCOME_SUMMARY_UNSPECIFIED', 'SUCCESS', 'FAILURE', 'INCONCLUSIVE', 'SKIPPED'],
        {
          description:
            'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
          default: undefined,
        },
      ),
    ),
    projectId: t.Optional(
      t.String({ description: 'The cloud project that owns the test matrix.' }),
    ),
    resultStorage: t.Optional(ResultStorageSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'TEST_STATE_UNSPECIFIED',
          'VALIDATING',
          'PENDING',
          'RUNNING',
          'FINISHED',
          'ERROR',
          'UNSUPPORTED_ENVIRONMENT',
          'INCOMPATIBLE_ENVIRONMENT',
          'INCOMPATIBLE_ARCHITECTURE',
          'CANCELLED',
          'INVALID',
        ],
        {
          description: 'Output only. Indicates the current progress of the test matrix.',
          default: undefined,
        },
      ),
    ),
    testExecutions: t.Optional(
      t.Array(TestExecutionSchema, {
        description:
          'Output only. The list of test executions that the service creates for this matrix.',
      }),
    ),
    testMatrixId: t.Optional(
      t.String({ description: 'Output only. Unique id set by the service.' }),
    ),
    testSpecification: t.Optional(TestSpecificationSchema),
    timestamp: t.Optional(
      t.String({ description: 'Output only. The time this test matrix was initially created.' }),
    ),
  },
  {
    description:
      'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
  },
)
