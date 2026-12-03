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

export const GoogleAutoSchema = Type.Object(
  {},
  {
    ref: 'GoogleAuto',
    description:
      'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
  },
)

export type GoogleAuto = Static<typeof GoogleAutoSchema>

export const AccountSchema = Type.Object(
  { googleAuto: Type.Optional(GoogleAutoSchema) },
  { ref: 'Account', description: 'Identifies an account and how to log into it.' },
)

export type Account = Static<typeof AccountSchema>

export const AndroidDeviceSchema = Type.Object(
  {
    androidModelId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    androidVersionId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientation: Type.Optional(
      Type.String({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  { ref: 'AndroidDevice', description: 'A single Android device.' },
)

export type AndroidDevice = Static<typeof AndroidDeviceSchema>

export const PerAndroidVersionInfoSchema = Type.Object(
  {
    deviceCapacity: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_CAPACITY_UNSPECIFIED'),
          Type.Literal('DEVICE_CAPACITY_HIGH'),
          Type.Literal('DEVICE_CAPACITY_MEDIUM'),
          Type.Literal('DEVICE_CAPACITY_LOW'),
          Type.Literal('DEVICE_CAPACITY_NONE'),
        ],
        { description: 'The number of online devices for an Android version.' },
      ),
    ),
    versionId: Type.Optional(Type.String({ description: 'An Android version.' })),
  },
  {
    ref: 'PerAndroidVersionInfo',
    description: 'A version-specific information of an Android model.',
  },
)

export type PerAndroidVersionInfo = Static<typeof PerAndroidVersionInfoSchema>

export const AndroidModelSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        description: 'The company that this device is branded with. Example: "Google", "Samsung".',
      }),
    ),
    codename: Type.Optional(
      Type.String({
        description:
          'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
      }),
    ),
    form: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_FORM_UNSPECIFIED'),
          Type.Literal('VIRTUAL'),
          Type.Literal('PHYSICAL'),
          Type.Literal('EMULATOR'),
        ],
        { description: 'Whether this device is virtual or physical.' },
      ),
    ),
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_FORM_FACTOR_UNSPECIFIED'),
          Type.Literal('PHONE'),
          Type.Literal('TABLET'),
          Type.Literal('WEARABLE'),
        ],
        { description: 'Whether this device is a phone, tablet, wearable, etc.' },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      }),
    ),
    lowFpsVideoRecording: Type.Optional(
      Type.Boolean({
        description:
          'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
      }),
    ),
    manufacturer: Type.Optional(Type.String({ description: 'The manufacturer of this device.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
      }),
    ),
    perVersionInfo: Type.Optional(
      Type.Array(PerAndroidVersionInfoSchema, {
        description: 'Version-specific information of an Android model.',
      }),
    ),
    screenDensity: Type.Optional(
      Type.Integer({ description: 'Screen density in DPI. This corresponds to ro.sf.lcd_density' }),
    ),
    screenX: Type.Optional(
      Type.Integer({
        description: 'Screen size in the horizontal (X) dimension measured in pixels.',
      }),
    ),
    screenY: Type.Optional(
      Type.Integer({
        description: 'Screen size in the vertical (Y) dimension measured in pixels.',
      }),
    ),
    supportedAbis: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
      }),
    ),
    supportedVersionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of Android versions this device supports.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'URL of a thumbnail image (photo) of the device.' }),
    ),
  },
  { ref: 'AndroidModel', description: 'A description of an Android device tests may be run on.' },
)

export type AndroidModel = Static<typeof AndroidModelSchema>

export const LocaleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id for this locale. Example: "en_US".' })),
    name: Type.Optional(
      Type.String({
        description: 'A human-friendly name for this language/locale. Example: "English".',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags for this dimension. Example: "default".' }),
    ),
  },
  { ref: 'Locale', description: 'A location/region designation for language.' },
)

export type Locale = Static<typeof LocaleSchema>

export const OrientationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The id for this orientation. Example: "portrait".' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A human-friendly name for this orientation. Example: "portrait".',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags for this dimension. Example: "default".' }),
    ),
  },
  { ref: 'Orientation', description: 'Screen orientation of the device.' },
)

export type Orientation = Static<typeof OrientationSchema>

export const AndroidRuntimeConfigurationSchema = Type.Object(
  {
    locales: Type.Optional(
      Type.Array(LocaleSchema, { description: 'The set of available locales.' }),
    ),
    orientations: Type.Optional(
      Type.Array(OrientationSchema, { description: 'The set of available orientations.' }),
    ),
  },
  {
    ref: 'AndroidRuntimeConfiguration',
    description: 'Android configuration that can be selected at the time a test is run.',
  },
)

export type AndroidRuntimeConfiguration = Static<typeof AndroidRuntimeConfigurationSchema>

export const DistributionSchema = Type.Object(
  {
    marketShare: Type.Optional(
      Type.Number({
        description:
          'Output only. The estimated fraction (0-1) of the total market with this configuration.',
      }),
    ),
    measurementTime: Type.Optional(
      Type.String({ description: 'Output only. The time this distribution was measured.' }),
    ),
  },
  {
    ref: 'Distribution',
    description:
      'Data about the relative number of devices running a given configuration of the Android platform.',
  },
)

export type Distribution = Static<typeof DistributionSchema>

export const DateSchema = Type.Object(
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
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const AndroidVersionSchema = Type.Object(
  {
    apiLevel: Type.Optional(
      Type.Integer({ description: 'The API level for this Android version. Examples: 18, 19.' }),
    ),
    codeName: Type.Optional(
      Type.String({
        description: 'The code name for this Android version. Examples: "JellyBean", "KitKat".',
      }),
    ),
    distribution: Type.Optional(DistributionSchema),
    id: Type.Optional(
      Type.String({
        description:
          'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
      }),
    ),
    releaseDate: Type.Optional(DateSchema),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
    versionString: Type.Optional(
      Type.String({
        description:
          'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
      }),
    ),
  },
  { ref: 'AndroidVersion', description: 'A version of the Android OS.' },
)

export type AndroidVersion = Static<typeof AndroidVersionSchema>

export const AndroidDeviceCatalogSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(AndroidModelSchema, {
        description: 'The set of supported Android device models.',
      }),
    ),
    runtimeConfiguration: Type.Optional(AndroidRuntimeConfigurationSchema),
    versions: Type.Optional(
      Type.Array(AndroidVersionSchema, {
        description: 'The set of supported Android OS versions.',
      }),
    ),
  },
  { ref: 'AndroidDeviceCatalog', description: 'The currently supported Android devices.' },
)

export type AndroidDeviceCatalog = Static<typeof AndroidDeviceCatalogSchema>

export const AndroidDeviceListSchema = Type.Object(
  {
    androidDevices: Type.Optional(
      Type.Array(AndroidDeviceSchema, { description: 'Required. A list of Android devices.' }),
    ),
  },
  {
    ref: 'AndroidDeviceList',
    description: 'A list of Android device configurations in which the test is to be executed.',
  },
)

export type AndroidDeviceList = Static<typeof AndroidDeviceListSchema>

export const FileReferenceSchema = Type.Object(
  {
    gcsPath: Type.Optional(
      Type.String({
        description:
          'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
      }),
    ),
  },
  { ref: 'FileReference', description: 'A reference to a file, used for user inputs.' },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const AppBundleSchema = Type.Object(
  { bundleLocation: Type.Optional(FileReferenceSchema) },
  {
    ref: 'AppBundle',
    description:
      'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
  },
)

export type AppBundle = Static<typeof AppBundleSchema>

export const TestTargetsForShardSchema = Type.Object(
  {
    testTargets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
      }),
    ),
  },
  { ref: 'TestTargetsForShard', description: 'Test targets for a shard.' },
)

export type TestTargetsForShard = Static<typeof TestTargetsForShardSchema>

export const ManualShardingSchema = Type.Object(
  {
    testTargetsForShard: Type.Optional(
      Type.Array(TestTargetsForShardSchema, {
        description:
          'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      }),
    ),
  },
  {
    ref: 'ManualSharding',
    description:
      'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
  },
)

export type ManualSharding = Static<typeof ManualShardingSchema>

export const UniformShardingSchema = Type.Object(
  {
    numShards: Type.Optional(
      Type.Integer({
        description:
          'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      }),
    ),
  },
  {
    ref: 'UniformSharding',
    description:
      'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
  },
)

export type UniformSharding = Static<typeof UniformShardingSchema>

export const ShardingOptionSchema = Type.Object(
  {
    manualSharding: Type.Optional(ManualShardingSchema),
    uniformSharding: Type.Optional(UniformShardingSchema),
  },
  { ref: 'ShardingOption', description: 'Options for enabling sharding.' },
)

export type ShardingOption = Static<typeof ShardingOptionSchema>

export const AndroidInstrumentationTestSchema = Type.Object(
  {
    appApk: Type.Optional(FileReferenceSchema),
    appBundle: Type.Optional(AppBundleSchema),
    appPackageId: Type.Optional(
      Type.String({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      }),
    ),
    orchestratorOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORCHESTRATOR_OPTION_UNSPECIFIED'),
          Type.Literal('USE_ORCHESTRATOR'),
          Type.Literal('DO_NOT_USE_ORCHESTRATOR'),
        ],
        {
          description:
            'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
        },
      ),
    ),
    shardingOption: Type.Optional(ShardingOptionSchema),
    testApk: Type.Optional(FileReferenceSchema),
    testPackageId: Type.Optional(
      Type.String({
        description:
          "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
      }),
    ),
    testRunnerClass: Type.Optional(
      Type.String({
        description:
          "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
      }),
    ),
    testTargets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      }),
    ),
  },
  {
    ref: 'AndroidInstrumentationTest',
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
  },
)

export type AndroidInstrumentationTest = Static<typeof AndroidInstrumentationTestSchema>

export const AndroidMatrixSchema = Type.Object(
  {
    androidModelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    androidVersionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locales: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  {
    ref: 'AndroidMatrix',
    description:
      'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
  },
)

export type AndroidMatrix = Static<typeof AndroidMatrixSchema>

export const RoboDirectiveSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('SINGLE_CLICK'),
          Type.Literal('ENTER_TEXT'),
          Type.Literal('IGNORE'),
        ],
        {
          description:
            'Required. The type of action that Robo should perform on the specified element.',
        },
      ),
    ),
    inputText: Type.Optional(
      Type.String({
        description:
          'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
      }),
    ),
  },
  {
    ref: 'RoboDirective',
    description:
      'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
  },
)

export type RoboDirective = Static<typeof RoboDirectiveSchema>

export const LauncherActivityIntentSchema = Type.Object(
  {},
  {
    ref: 'LauncherActivityIntent',
    description: 'Specifies an intent that starts the main launcher activity.',
  },
)

export type LauncherActivityIntent = Static<typeof LauncherActivityIntentSchema>

export const StartActivityIntentSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'Action name. Required for START_ACTIVITY.' }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), { description: 'Intent categories to set on the intent.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'URI for the action.' })),
  },
  {
    ref: 'StartActivityIntent',
    description: 'A starting intent specified by an action, uri, and categories.',
  },
)

export type StartActivityIntent = Static<typeof StartActivityIntentSchema>

export const RoboStartingIntentSchema = Type.Object(
  {
    launcherActivity: Type.Optional(LauncherActivityIntentSchema),
    startActivity: Type.Optional(StartActivityIntentSchema),
    timeout: Type.Optional(Type.String({ description: 'Timeout in seconds for each intent.' })),
  },
  {
    ref: 'RoboStartingIntent',
    description: 'Message for specifying the start activities to crawl.',
  },
)

export type RoboStartingIntent = Static<typeof RoboStartingIntentSchema>

export const AndroidRoboTestSchema = Type.Object(
  {
    appApk: Type.Optional(FileReferenceSchema),
    appBundle: Type.Optional(AppBundleSchema),
    appInitialActivity: Type.Optional(
      Type.String({ description: 'The initial activity that should be used to start the app.' }),
    ),
    appPackageId: Type.Optional(
      Type.String({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      }),
    ),
    maxDepth: Type.Optional(
      Type.Integer({
        description:
          'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
      }),
    ),
    maxSteps: Type.Optional(
      Type.Integer({
        description: 'The max number of steps Robo can execute. Default is no limit.',
      }),
    ),
    roboDirectives: Type.Optional(
      Type.Array(RoboDirectiveSchema, {
        description:
          'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
      }),
    ),
    roboMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROBO_MODE_UNSPECIFIED'),
          Type.Literal('ROBO_VERSION_1'),
          Type.Literal('ROBO_VERSION_2'),
        ],
        {
          description:
            'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
        },
      ),
    ),
    roboScript: Type.Optional(FileReferenceSchema),
    startingIntents: Type.Optional(
      Type.Array(RoboStartingIntentSchema, {
        description:
          'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
      }),
    ),
  },
  {
    ref: 'AndroidRoboTest',
    description:
      'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
  },
)

export type AndroidRoboTest = Static<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = Type.Object(
  {
    appApk: Type.Optional(FileReferenceSchema),
    appBundle: Type.Optional(AppBundleSchema),
    appPackageId: Type.Optional(
      Type.String({
        description:
          "The java package for the application under test. The default is determined by examining the application's manifest.",
      }),
    ),
    scenarioLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
      }),
    ),
    scenarios: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
      }),
    ),
  },
  {
    ref: 'AndroidTestLoop',
    description:
      'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
  },
)

export type AndroidTestLoop = Static<typeof AndroidTestLoopSchema>

export const ApkSchema = Type.Object(
  {
    location: Type.Optional(FileReferenceSchema),
    packageName: Type.Optional(
      Type.String({
        description:
          "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
      }),
    ),
  },
  { ref: 'Apk', description: 'An Android package file to install.' },
)

export type Apk = Static<typeof ApkSchema>

export const IntentFilterSchema = Type.Object(
  {
    actionNames: Type.Optional(
      Type.Array(Type.String(), { description: 'The android:name value of the tag.' }),
    ),
    categoryNames: Type.Optional(
      Type.Array(Type.String(), { description: 'The android:name value of the tag.' }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The android:mimeType value of the tag.' })),
  },
  {
    ref: 'IntentFilter',
    description:
      'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
  },
)

export type IntentFilter = Static<typeof IntentFilterSchema>

export const MetadataSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The android:name value' })),
    value: Type.Optional(Type.String({ description: 'The android:value value' })),
  },
  {
    ref: 'Metadata',
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const UsesFeatureSchema = Type.Object(
  {
    isRequired: Type.Optional(Type.Boolean({ description: 'The android:required value' })),
    name: Type.Optional(Type.String({ description: 'The android:name value' })),
  },
  {
    ref: 'UsesFeature',
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
  },
)

export type UsesFeature = Static<typeof UsesFeatureSchema>

export const ApkManifestSchema = Type.Object(
  {
    applicationLabel: Type.Optional(
      Type.String({ description: 'User-readable name for the application.' }),
    ),
    intentFilters: Type.Optional(Type.Array(IntentFilterSchema)),
    maxSdkVersion: Type.Optional(
      Type.Integer({
        description: 'Maximum API level on which the application is designed to run.',
      }),
    ),
    metadata: Type.Optional(
      Type.Array(MetadataSchema, { description: 'Meta-data tags defined in the manifest.' }),
    ),
    minSdkVersion: Type.Optional(
      Type.Integer({ description: 'Minimum API level required for the application to run.' }),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'Full Java-style package name for this application, e.g. "com.example.foo".',
      }),
    ),
    targetSdkVersion: Type.Optional(
      Type.Integer({
        description: 'Specifies the API Level on which the application is designed to run.',
      }),
    ),
    usesFeature: Type.Optional(
      Type.Array(UsesFeatureSchema, { description: 'Feature usage tags defined in the manifest.' }),
    ),
    usesPermission: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Permissions declared to be used by the application',
      }),
    ),
    versionCode: Type.Optional(
      Type.String({ description: 'Version number used internally by the app.' }),
    ),
    versionName: Type.Optional(Type.String({ description: 'Version number shown to users.' })),
  },
  {
    ref: 'ApkManifest',
    description:
      'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
  },
)

export type ApkManifest = Static<typeof ApkManifestSchema>

export const ApkDetailSchema = Type.Object(
  { apkManifest: Type.Optional(ApkManifestSchema) },
  {
    ref: 'ApkDetail',
    description:
      'Android application details based on application manifest and apk archive contents.',
  },
)

export type ApkDetail = Static<typeof ApkDetailSchema>

export const CancelTestMatrixResponseSchema = Type.Object(
  {
    testState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEST_STATE_UNSPECIFIED'),
          Type.Literal('VALIDATING'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('FINISHED'),
          Type.Literal('ERROR'),
          Type.Literal('UNSUPPORTED_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ARCHITECTURE'),
          Type.Literal('CANCELLED'),
          Type.Literal('INVALID'),
        ],
        {
          description:
            'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
        },
      ),
    ),
  },
  {
    ref: 'CancelTestMatrixResponse',
    description: 'Response containing the current state of the specified test matrix.',
  },
)

export type CancelTestMatrixResponse = Static<typeof CancelTestMatrixResponseSchema>

export const ClientInfoDetailSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'Required. The key of detailed client information.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'Required. The value of detailed client information.' }),
    ),
  },
  {
    ref: 'ClientInfoDetail',
    description:
      "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
  },
)

export type ClientInfoDetail = Static<typeof ClientInfoDetailSchema>

export const ClientInfoSchema = Type.Object(
  {
    clientInfoDetails: Type.Optional(
      Type.Array(ClientInfoDetailSchema, {
        description: 'The list of detailed information about client.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Client name, such as gcloud.' })),
  },
  { ref: 'ClientInfo', description: 'Information about the client which invoked the test.' },
)

export type ClientInfo = Static<typeof ClientInfoSchema>

export const ObbFileSchema = Type.Object(
  {
    obb: Type.Optional(FileReferenceSchema),
    obbFileName: Type.Optional(
      Type.String({
        description:
          'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
      }),
    ),
  },
  {
    ref: 'ObbFile',
    description: 'An opaque binary blob file to install on the device before the test starts.',
  },
)

export type ObbFile = Static<typeof ObbFileSchema>

export const RegularFileSchema = Type.Object(
  {
    content: Type.Optional(FileReferenceSchema),
    devicePath: Type.Optional(
      Type.String({
        description:
          'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
      }),
    ),
  },
  {
    ref: 'RegularFile',
    description: 'A file or directory to install on the device before the test starts.',
  },
)

export type RegularFile = Static<typeof RegularFileSchema>

export const DeviceFileSchema = Type.Object(
  { obbFile: Type.Optional(ObbFileSchema), regularFile: Type.Optional(RegularFileSchema) },
  { ref: 'DeviceFile', description: 'A single device file description.' },
)

export type DeviceFile = Static<typeof DeviceFileSchema>

export const DeviceIpBlockSchema = Type.Object(
  {
    addedDate: Type.Optional(DateSchema),
    block: Type.Optional(
      Type.String({ description: 'An IP address block in CIDR notation eg: 34.68.194.64/29' }),
    ),
    form: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_FORM_UNSPECIFIED'),
          Type.Literal('VIRTUAL'),
          Type.Literal('PHYSICAL'),
          Type.Literal('EMULATOR'),
        ],
        { description: 'Whether this block is used by physical or virtual devices' },
      ),
    ),
  },
  { ref: 'DeviceIpBlock', description: 'A single device IP block' },
)

export type DeviceIpBlock = Static<typeof DeviceIpBlockSchema>

export const DeviceIpBlockCatalogSchema = Type.Object(
  {
    ipBlocks: Type.Optional(
      Type.Array(DeviceIpBlockSchema, {
        description: 'The device IP blocks used by Firebase Test Lab',
      }),
    ),
  },
  { ref: 'DeviceIpBlockCatalog', description: 'List of IP blocks used by the Firebase Test Lab' },
)

export type DeviceIpBlockCatalog = Static<typeof DeviceIpBlockCatalogSchema>

export const IosDeviceSchema = Type.Object(
  {
    iosModelId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    iosVersionId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
    orientation: Type.Optional(
      Type.String({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      }),
    ),
  },
  { ref: 'IosDevice', description: 'A single iOS device.' },
)

export type IosDevice = Static<typeof IosDeviceSchema>

export const EnvironmentSchema = Type.Object(
  { androidDevice: Type.Optional(AndroidDeviceSchema), iosDevice: Type.Optional(IosDeviceSchema) },
  { ref: 'Environment', description: 'The environment in which the test is run.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const IosDeviceListSchema = Type.Object(
  {
    iosDevices: Type.Optional(
      Type.Array(IosDeviceSchema, { description: 'Required. A list of iOS devices.' }),
    ),
  },
  {
    ref: 'IosDeviceList',
    description: 'A list of iOS device configurations in which the test is to be executed.',
  },
)

export type IosDeviceList = Static<typeof IosDeviceListSchema>

export const EnvironmentMatrixSchema = Type.Object(
  {
    androidDeviceList: Type.Optional(AndroidDeviceListSchema),
    androidMatrix: Type.Optional(AndroidMatrixSchema),
    iosDeviceList: Type.Optional(IosDeviceListSchema),
  },
  {
    ref: 'EnvironmentMatrix',
    description: 'The matrix of environments in which the test is to be executed.',
  },
)

export type EnvironmentMatrix = Static<typeof EnvironmentMatrixSchema>

export const EnvironmentVariableSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key for the environment variable.' })),
    value: Type.Optional(Type.String({ description: 'Value for the environment variable.' })),
  },
  {
    ref: 'EnvironmentVariable',
    description: 'A key-value pair passed as an environment variable to the test.',
  },
)

export type EnvironmentVariable = Static<typeof EnvironmentVariableSchema>

export const GetApkDetailsResponseSchema = Type.Object(
  { apkDetail: Type.Optional(ApkDetailSchema) },
  {
    ref: 'GetApkDetailsResponse',
    description: 'Response containing the details of the specified Android application APK.',
  },
)

export type GetApkDetailsResponse = Static<typeof GetApkDetailsResponseSchema>

export const GoogleCloudStorageSchema = Type.Object(
  {
    gcsPath: Type.Optional(
      Type.String({
        description:
          'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudStorage',
    description: 'A storage location within Google cloud storage (GCS).',
  },
)

export type GoogleCloudStorage = Static<typeof GoogleCloudStorageSchema>

export const PerIosVersionInfoSchema = Type.Object(
  {
    deviceCapacity: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_CAPACITY_UNSPECIFIED'),
          Type.Literal('DEVICE_CAPACITY_HIGH'),
          Type.Literal('DEVICE_CAPACITY_MEDIUM'),
          Type.Literal('DEVICE_CAPACITY_LOW'),
          Type.Literal('DEVICE_CAPACITY_NONE'),
        ],
        { description: 'The number of online devices for an iOS version.' },
      ),
    ),
    versionId: Type.Optional(Type.String({ description: 'An iOS version.' })),
  },
  { ref: 'PerIosVersionInfo', description: 'A version-specific information of an iOS model.' },
)

export type PerIosVersionInfo = Static<typeof PerIosVersionInfoSchema>

export const IosModelSchema = Type.Object(
  {
    deviceCapabilities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
      }),
    ),
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_FORM_FACTOR_UNSPECIFIED'),
          Type.Literal('PHONE'),
          Type.Literal('TABLET'),
          Type.Literal('WEARABLE'),
        ],
        { description: 'Whether this device is a phone, tablet, wearable, etc.' },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
      }),
    ),
    perVersionInfo: Type.Optional(
      Type.Array(PerIosVersionInfoSchema, {
        description: 'Version-specific information of an iOS model.',
      }),
    ),
    screenDensity: Type.Optional(Type.Integer({ description: 'Screen density in DPI.' })),
    screenX: Type.Optional(
      Type.Integer({
        description: 'Screen size in the horizontal (X) dimension measured in pixels.',
      }),
    ),
    screenY: Type.Optional(
      Type.Integer({
        description: 'Screen size in the vertical (Y) dimension measured in pixels.',
      }),
    ),
    supportedVersionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of iOS major software versions this device supports.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
  },
  { ref: 'IosModel', description: 'A description of an iOS device tests may be run on.' },
)

export type IosModel = Static<typeof IosModelSchema>

export const IosRuntimeConfigurationSchema = Type.Object(
  {
    locales: Type.Optional(
      Type.Array(LocaleSchema, { description: 'The set of available locales.' }),
    ),
    orientations: Type.Optional(
      Type.Array(OrientationSchema, { description: 'The set of available orientations.' }),
    ),
  },
  {
    ref: 'IosRuntimeConfiguration',
    description: 'iOS configuration that can be selected at the time a test is run.',
  },
)

export type IosRuntimeConfiguration = Static<typeof IosRuntimeConfigurationSchema>

export const IosVersionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
      }),
    ),
    majorVersion: Type.Optional(
      Type.Integer({
        description: 'An integer representing the major iOS version. Examples: "8", "9".',
      }),
    ),
    minorVersion: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minor iOS version. Examples: "1", "2".',
      }),
    ),
    supportedXcodeVersionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The available Xcode versions for this version.' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      }),
    ),
  },
  { ref: 'IosVersion', description: 'An iOS version.' },
)

export type IosVersion = Static<typeof IosVersionSchema>

export const XcodeVersionSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for this Xcode version. Example: "default".',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The id for this version. Example: "9.2".' }),
    ),
  },
  { ref: 'XcodeVersion', description: 'An Xcode version that an iOS version is compatible with.' },
)

export type XcodeVersion = Static<typeof XcodeVersionSchema>

export const IosDeviceCatalogSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(IosModelSchema, { description: 'The set of supported iOS device models.' }),
    ),
    runtimeConfiguration: Type.Optional(IosRuntimeConfigurationSchema),
    versions: Type.Optional(
      Type.Array(IosVersionSchema, { description: 'The set of supported iOS software versions.' }),
    ),
    xcodeVersions: Type.Optional(
      Type.Array(XcodeVersionSchema, { description: 'The set of supported Xcode versions.' }),
    ),
  },
  { ref: 'IosDeviceCatalog', description: 'The currently supported iOS devices.' },
)

export type IosDeviceCatalog = Static<typeof IosDeviceCatalogSchema>

export const IosDeviceFileSchema = Type.Object(
  {
    bundleId: Type.Optional(
      Type.String({
        description:
          'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
      }),
    ),
    content: Type.Optional(FileReferenceSchema),
    devicePath: Type.Optional(
      Type.String({
        description: "Location of the file on the device, inside the app's sandboxed filesystem",
      }),
    ),
  },
  {
    ref: 'IosDeviceFile',
    description: 'A file or directory to install on the device before the test starts.',
  },
)

export type IosDeviceFile = Static<typeof IosDeviceFileSchema>

export const IosTestLoopSchema = Type.Object(
  {
    appBundleId: Type.Optional(
      Type.String({ description: 'Output only. The bundle id for the application under test.' }),
    ),
    appIpa: Type.Optional(FileReferenceSchema),
    scenarios: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
      }),
    ),
  },
  {
    ref: 'IosTestLoop',
    description:
      'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
  },
)

export type IosTestLoop = Static<typeof IosTestLoopSchema>

export const IosTestSetupSchema = Type.Object(
  {
    additionalIpas: Type.Optional(
      Type.Array(FileReferenceSchema, {
        description: 'iOS apps to install in addition to those being directly tested.',
      }),
    ),
    networkProfile: Type.Optional(
      Type.String({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      }),
    ),
    pullDirectories: Type.Optional(
      Type.Array(IosDeviceFileSchema, {
        description:
          "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
      }),
    ),
    pushFiles: Type.Optional(
      Type.Array(IosDeviceFileSchema, {
        description: 'List of files to push to the device before starting the test.',
      }),
    ),
  },
  {
    ref: 'IosTestSetup',
    description: 'A description of how to set up an iOS device prior to running the test.',
  },
)

export type IosTestSetup = Static<typeof IosTestSetupSchema>

export const IosXcTestSchema = Type.Object(
  {
    appBundleId: Type.Optional(
      Type.String({ description: 'Output only. The bundle id for the application under test.' }),
    ),
    testSpecialEntitlements: Type.Optional(
      Type.Boolean({
        description:
          'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
      }),
    ),
    testsZip: Type.Optional(FileReferenceSchema),
    xcodeVersion: Type.Optional(
      Type.String({
        description:
          'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
      }),
    ),
    xctestrun: Type.Optional(FileReferenceSchema),
  },
  {
    ref: 'IosXcTest',
    description:
      'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
  },
)

export type IosXcTest = Static<typeof IosXcTestSchema>

export const TrafficRuleSchema = Type.Object(
  {
    bandwidth: Type.Optional(Type.Number({ description: 'Bandwidth in kbits/second.' })),
    burst: Type.Optional(Type.Number({ description: 'Burst size in kbits.' })),
    delay: Type.Optional(Type.String({ description: 'Packet delay, must be >= 0.' })),
    packetDuplicationRatio: Type.Optional(
      Type.Number({ description: 'Packet duplication ratio (0.0 - 1.0).' }),
    ),
    packetLossRatio: Type.Optional(Type.Number({ description: 'Packet loss ratio (0.0 - 1.0).' })),
  },
  { ref: 'TrafficRule', description: 'Network emulation parameters.' },
)

export type TrafficRule = Static<typeof TrafficRuleSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    downRule: Type.Optional(TrafficRuleSchema),
    id: Type.Optional(
      Type.String({ description: 'The unique opaque id for this network traffic configuration.' }),
    ),
    upRule: Type.Optional(TrafficRuleSchema),
  },
  { ref: 'NetworkConfiguration' },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const NetworkConfigurationCatalogSchema = Type.Object(
  { configurations: Type.Optional(Type.Array(NetworkConfigurationSchema)) },
  { ref: 'NetworkConfigurationCatalog' },
)

export type NetworkConfigurationCatalog = Static<typeof NetworkConfigurationCatalogSchema>

export const ProvidedSoftwareCatalogSchema = Type.Object(
  {
    androidxOrchestratorVersion: Type.Optional(
      Type.String({
        description:
          'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
      }),
    ),
    orchestratorVersion: Type.Optional(
      Type.String({
        description:
          'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
      }),
    ),
  },
  {
    ref: 'ProvidedSoftwareCatalog',
    description: 'The currently provided software environment on the devices under test.',
  },
)

export type ProvidedSoftwareCatalog = Static<typeof ProvidedSoftwareCatalogSchema>

export const ToolResultsExecutionSchema = Type.Object(
  {
    executionId: Type.Optional(
      Type.String({ description: 'Output only. A tool results execution ID.' }),
    ),
    historyId: Type.Optional(
      Type.String({ description: 'Output only. A tool results history ID.' }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Output only. The cloud project that owns the tool results execution.',
      }),
    ),
  },
  {
    ref: 'ToolResultsExecution',
    description:
      'Represents a tool results execution resource. This has the results of a TestMatrix.',
  },
)

export type ToolResultsExecution = Static<typeof ToolResultsExecutionSchema>

export const ToolResultsHistorySchema = Type.Object(
  {
    historyId: Type.Optional(Type.String({ description: 'Required. A tool results history ID.' })),
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The cloud project that owns the tool results history.',
      }),
    ),
  },
  { ref: 'ToolResultsHistory', description: 'Represents a tool results history resource.' },
)

export type ToolResultsHistory = Static<typeof ToolResultsHistorySchema>

export const ResultStorageSchema = Type.Object(
  {
    googleCloudStorage: Type.Optional(GoogleCloudStorageSchema),
    resultsUrl: Type.Optional(
      Type.String({ description: 'Output only. URL to the results in the Firebase Web Console.' }),
    ),
    toolResultsExecution: Type.Optional(ToolResultsExecutionSchema),
    toolResultsHistory: Type.Optional(ToolResultsHistorySchema),
  },
  {
    ref: 'ResultStorage',
    description: 'Locations where the results of running the test are stored.',
  },
)

export type ResultStorage = Static<typeof ResultStorageSchema>

export const ShardSchema = Type.Object(
  {
    numShards: Type.Optional(
      Type.Integer({ description: 'Output only. The total number of shards.' }),
    ),
    shardIndex: Type.Optional(
      Type.Integer({ description: 'Output only. The index of the shard among all the shards.' }),
    ),
    testTargetsForShard: Type.Optional(TestTargetsForShardSchema),
  },
  { ref: 'Shard', description: 'Output only. Details about the shard.' },
)

export type Shard = Static<typeof ShardSchema>

export const SystraceSetupSchema = Type.Object(
  {
    durationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
      }),
    ),
  },
  { ref: 'SystraceSetup' },
)

export type SystraceSetup = Static<typeof SystraceSetupSchema>

export const TestDetailsSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
      }),
    ),
    progressMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
      }),
    ),
  },
  { ref: 'TestDetails', description: 'Additional details about the progress of the running test.' },
)

export type TestDetails = Static<typeof TestDetailsSchema>

export const TestEnvironmentCatalogSchema = Type.Object(
  {
    androidDeviceCatalog: Type.Optional(AndroidDeviceCatalogSchema),
    deviceIpBlockCatalog: Type.Optional(DeviceIpBlockCatalogSchema),
    iosDeviceCatalog: Type.Optional(IosDeviceCatalogSchema),
    networkConfigurationCatalog: Type.Optional(NetworkConfigurationCatalogSchema),
    softwareCatalog: Type.Optional(ProvidedSoftwareCatalogSchema),
  },
  { ref: 'TestEnvironmentCatalog', description: 'A description of a test environment.' },
)

export type TestEnvironmentCatalog = Static<typeof TestEnvironmentCatalogSchema>

export const TestSetupSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    additionalApks: Type.Optional(
      Type.Array(ApkSchema, {
        description:
          'APKs to install in addition to those being directly tested. Currently capped at 100.',
      }),
    ),
    directoriesToPull: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
      }),
    ),
    dontAutograntPermissions: Type.Optional(
      Type.Boolean({
        description: 'Whether to prevent all runtime permissions to be granted at app install',
      }),
    ),
    environmentVariables: Type.Optional(
      Type.Array(EnvironmentVariableSchema, {
        description:
          'Environment variables to set for the test (only applicable for instrumentation tests).',
      }),
    ),
    filesToPush: Type.Optional(
      Type.Array(DeviceFileSchema, {
        description: 'List of files to push to the device before starting the test.',
      }),
    ),
    networkProfile: Type.Optional(
      Type.String({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      }),
    ),
    systrace: Type.Optional(SystraceSetupSchema),
  },
  {
    ref: 'TestSetup',
    description: 'A description of how to set up the Android device prior to running the test.',
  },
)

export type TestSetup = Static<typeof TestSetupSchema>

export const TestSpecificationSchema = Type.Object(
  {
    androidInstrumentationTest: Type.Optional(AndroidInstrumentationTestSchema),
    androidRoboTest: Type.Optional(AndroidRoboTestSchema),
    androidTestLoop: Type.Optional(AndroidTestLoopSchema),
    disablePerformanceMetrics: Type.Optional(
      Type.Boolean({
        description: 'Disables performance metrics recording. May reduce test latency.',
      }),
    ),
    disableVideoRecording: Type.Optional(
      Type.Boolean({ description: 'Disables video recording. May reduce test latency.' }),
    ),
    iosTestLoop: Type.Optional(IosTestLoopSchema),
    iosTestSetup: Type.Optional(IosTestSetupSchema),
    iosXcTest: Type.Optional(IosXcTestSchema),
    testSetup: Type.Optional(TestSetupSchema),
    testTimeout: Type.Optional(
      Type.String({
        description:
          'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
      }),
    ),
  },
  { ref: 'TestSpecification', description: 'A description of how to run the test.' },
)

export type TestSpecification = Static<typeof TestSpecificationSchema>

export const ToolResultsStepSchema = Type.Object(
  {
    executionId: Type.Optional(
      Type.String({ description: 'Output only. A tool results execution ID.' }),
    ),
    historyId: Type.Optional(
      Type.String({ description: 'Output only. A tool results history ID.' }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Output only. The cloud project that owns the tool results step.',
      }),
    ),
    stepId: Type.Optional(Type.String({ description: 'Output only. A tool results step ID.' })),
  },
  {
    ref: 'ToolResultsStep',
    description:
      'Represents a tool results step resource. This has the results of a TestExecution.',
  },
)

export type ToolResultsStep = Static<typeof ToolResultsStepSchema>

export const TestExecutionSchema = Type.Object(
  {
    environment: Type.Optional(EnvironmentSchema),
    id: Type.Optional(Type.String({ description: 'Output only. Unique id set by the service.' })),
    matrixId: Type.Optional(
      Type.String({ description: 'Output only. Id of the containing TestMatrix.' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Output only. The cloud project that owns the test execution.' }),
    ),
    shard: Type.Optional(ShardSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEST_STATE_UNSPECIFIED'),
          Type.Literal('VALIDATING'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('FINISHED'),
          Type.Literal('ERROR'),
          Type.Literal('UNSUPPORTED_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ARCHITECTURE'),
          Type.Literal('CANCELLED'),
          Type.Literal('INVALID'),
        ],
        {
          description:
            'Output only. Indicates the current progress of the test execution (e.g., FINISHED).',
        },
      ),
    ),
    testDetails: Type.Optional(TestDetailsSchema),
    testSpecification: Type.Optional(TestSpecificationSchema),
    timestamp: Type.Optional(
      Type.String({
        description: 'Output only. The time this test execution was initially created.',
      }),
    ),
    toolResultsStep: Type.Optional(ToolResultsStepSchema),
  },
  { ref: 'TestExecution', description: 'A single test executed in a single environment.' },
)

export type TestExecution = Static<typeof TestExecutionSchema>

export const TestMatrixSchema = Type.Object(
  {
    clientInfo: Type.Optional(ClientInfoSchema),
    environmentMatrix: Type.Optional(EnvironmentMatrixSchema),
    failFast: Type.Optional(
      Type.Boolean({
        description:
          'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
      }),
    ),
    flakyTestAttempts: Type.Optional(
      Type.Integer({
        description:
          'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
      }),
    ),
    invalidMatrixDetails: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID_MATRIX_DETAILS_UNSPECIFIED'),
          Type.Literal('DETAILS_UNAVAILABLE'),
          Type.Literal('MALFORMED_APK'),
          Type.Literal('MALFORMED_TEST_APK'),
          Type.Literal('NO_MANIFEST'),
          Type.Literal('NO_PACKAGE_NAME'),
          Type.Literal('INVALID_PACKAGE_NAME'),
          Type.Literal('TEST_SAME_AS_APP'),
          Type.Literal('NO_INSTRUMENTATION'),
          Type.Literal('NO_SIGNATURE'),
          Type.Literal('INSTRUMENTATION_ORCHESTRATOR_INCOMPATIBLE'),
          Type.Literal('NO_TEST_RUNNER_CLASS'),
          Type.Literal('NO_LAUNCHER_ACTIVITY'),
          Type.Literal('FORBIDDEN_PERMISSIONS'),
          Type.Literal('INVALID_ROBO_DIRECTIVES'),
          Type.Literal('INVALID_RESOURCE_NAME'),
          Type.Literal('INVALID_DIRECTIVE_ACTION'),
          Type.Literal('TEST_LOOP_INTENT_FILTER_NOT_FOUND'),
          Type.Literal('SCENARIO_LABEL_NOT_DECLARED'),
          Type.Literal('SCENARIO_LABEL_MALFORMED'),
          Type.Literal('SCENARIO_NOT_DECLARED'),
          Type.Literal('DEVICE_ADMIN_RECEIVER'),
          Type.Literal('MALFORMED_XC_TEST_ZIP'),
          Type.Literal('BUILT_FOR_IOS_SIMULATOR'),
          Type.Literal('NO_TESTS_IN_XC_TEST_ZIP'),
          Type.Literal('USE_DESTINATION_ARTIFACTS'),
          Type.Literal('TEST_NOT_APP_HOSTED'),
          Type.Literal('PLIST_CANNOT_BE_PARSED'),
          Type.Literal('TEST_ONLY_APK'),
          Type.Literal('MALFORMED_IPA'),
          Type.Literal('MISSING_URL_SCHEME'),
          Type.Literal('MALFORMED_APP_BUNDLE'),
          Type.Literal('NO_CODE_APK'),
          Type.Literal('INVALID_INPUT_APK'),
          Type.Literal('INVALID_APK_PREVIEW_SDK'),
          Type.Literal('MATRIX_TOO_LARGE'),
          Type.Literal('TEST_QUOTA_EXCEEDED'),
          Type.Literal('SERVICE_NOT_ACTIVATED'),
          Type.Literal('UNKNOWN_PERMISSION_ERROR'),
        ],
        {
          description:
            'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
        },
      ),
    ),
    outcomeSummary: Type.Optional(
      Type.Union(
        [
          Type.Literal('OUTCOME_SUMMARY_UNSPECIFIED'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INCONCLUSIVE'),
          Type.Literal('SKIPPED'),
        ],
        {
          description:
            'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
        },
      ),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The cloud project that owns the test matrix.' }),
    ),
    resultStorage: Type.Optional(ResultStorageSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEST_STATE_UNSPECIFIED'),
          Type.Literal('VALIDATING'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('FINISHED'),
          Type.Literal('ERROR'),
          Type.Literal('UNSUPPORTED_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ENVIRONMENT'),
          Type.Literal('INCOMPATIBLE_ARCHITECTURE'),
          Type.Literal('CANCELLED'),
          Type.Literal('INVALID'),
        ],
        { description: 'Output only. Indicates the current progress of the test matrix.' },
      ),
    ),
    testExecutions: Type.Optional(
      Type.Array(TestExecutionSchema, {
        description:
          'Output only. The list of test executions that the service creates for this matrix.',
      }),
    ),
    testMatrixId: Type.Optional(
      Type.String({ description: 'Output only. Unique id set by the service.' }),
    ),
    testSpecification: Type.Optional(TestSpecificationSchema),
    timestamp: Type.Optional(
      Type.String({ description: 'Output only. The time this test matrix was initially created.' }),
    ),
  },
  {
    ref: 'TestMatrix',
    description:
      'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
  },
)

export type TestMatrix = Static<typeof TestMatrixSchema>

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
