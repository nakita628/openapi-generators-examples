import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleAutoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
    ),
  ),
  v.metadata({ ref: 'GoogleAuto' }),
)

export type GoogleAuto = v.InferOutput<typeof GoogleAutoSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        googleAuto: v.pipe(GoogleAutoSchema, v.description('An automatic google login account.')),
      }),
    ),
    v.description('Identifies an account and how to log into it.'),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AndroidDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidModelId: v.pipe(
          v.string(),
          v.description(
            'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        androidVersionId: v.pipe(
          v.string(),
          v.description(
            'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        orientation: v.pipe(
          v.string(),
          v.description(
            'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
      }),
    ),
    v.description('A single Android device.'),
  ),
  v.metadata({ ref: 'AndroidDevice' }),
)

export type AndroidDevice = v.InferOutput<typeof AndroidDeviceSchema>

export const PerAndroidVersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceCapacity: v.pipe(
          v.picklist([
            'DEVICE_CAPACITY_UNSPECIFIED',
            'DEVICE_CAPACITY_HIGH',
            'DEVICE_CAPACITY_MEDIUM',
            'DEVICE_CAPACITY_LOW',
            'DEVICE_CAPACITY_NONE',
          ]),
          v.description('The number of online devices for an Android version.'),
        ),
        versionId: v.pipe(v.string(), v.description('An Android version.')),
      }),
    ),
    v.description('A version-specific information of an Android model.'),
  ),
  v.metadata({ ref: 'PerAndroidVersionInfo' }),
)

export type PerAndroidVersionInfo = v.InferOutput<typeof PerAndroidVersionInfoSchema>

export const AndroidModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brand: v.pipe(
          v.string(),
          v.description(
            'The company that this device is branded with. Example: "Google", "Samsung".',
          ),
        ),
        codename: v.pipe(
          v.string(),
          v.description(
            'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
          ),
        ),
        form: v.pipe(
          v.picklist(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR']),
          v.description('Whether this device is virtual or physical.'),
        ),
        formFactor: v.pipe(
          v.picklist(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE']),
          v.description('Whether this device is a phone, tablet, wearable, etc.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
          ),
        ),
        lowFpsVideoRecording: v.pipe(
          v.boolean(),
          v.description(
            'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
          ),
        ),
        manufacturer: v.pipe(v.string(), v.description('The manufacturer of this device.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
          ),
        ),
        perVersionInfo: v.pipe(
          v.array(PerAndroidVersionInfoSchema),
          v.description('Version-specific information of an Android model.'),
        ),
        screenDensity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen density in DPI. This corresponds to ro.sf.lcd_density'),
        ),
        screenX: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen size in the horizontal (X) dimension measured in pixels.'),
        ),
        screenY: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen size in the vertical (Y) dimension measured in pixels.'),
        ),
        supportedAbis: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
          ),
        ),
        supportedVersionIds: v.pipe(
          v.array(v.string()),
          v.description('The set of Android versions this device supports.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Examples: "default", "preview", "deprecated".'),
        ),
        thumbnailUrl: v.pipe(
          v.string(),
          v.description('URL of a thumbnail image (photo) of the device.'),
        ),
      }),
    ),
    v.description('A description of an Android device tests may be run on.'),
  ),
  v.metadata({ ref: 'AndroidModel' }),
)

export type AndroidModel = v.InferOutput<typeof AndroidModelSchema>

export const LocaleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The id for this locale. Example: "en_US".')),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for this language/locale. Example: "English".'),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
          ),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Example: "default".'),
        ),
      }),
    ),
    v.description('A location/region designation for language.'),
  ),
  v.metadata({ ref: 'Locale' }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const OrientationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The id for this orientation. Example: "portrait".')),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for this orientation. Example: "portrait".'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Example: "default".'),
        ),
      }),
    ),
    v.description('Screen orientation of the device.'),
  ),
  v.metadata({ ref: 'Orientation' }),
)

export type Orientation = v.InferOutput<typeof OrientationSchema>

export const AndroidRuntimeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locales: v.pipe(v.array(LocaleSchema), v.description('The set of available locales.')),
        orientations: v.pipe(
          v.array(OrientationSchema),
          v.description('The set of available orientations.'),
        ),
      }),
    ),
    v.description('Android configuration that can be selected at the time a test is run.'),
  ),
  v.metadata({ ref: 'AndroidRuntimeConfiguration' }),
)

export type AndroidRuntimeConfiguration = v.InferOutput<typeof AndroidRuntimeConfigurationSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        marketShare: v.pipe(
          v.number(),
          v.description(
            'Output only. The estimated fraction (0-1) of the total market with this configuration.',
          ),
        ),
        measurementTime: v.pipe(
          v.string(),
          v.description('Output only. The time this distribution was measured.'),
        ),
      }),
    ),
    v.description(
      'Data about the relative number of devices running a given configuration of the Android platform.',
    ),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AndroidVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The API level for this Android version. Examples: 18, 19.'),
        ),
        codeName: v.pipe(
          v.string(),
          v.description('The code name for this Android version. Examples: "JellyBean", "KitKat".'),
        ),
        distribution: v.pipe(DistributionSchema, v.description('Market share for this version.')),
        id: v.pipe(
          v.string(),
          v.description(
            'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
          ),
        ),
        releaseDate: v.pipe(
          DateSchema,
          v.description('The date this Android version became available in the market.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Examples: "default", "preview", "deprecated".'),
        ),
        versionString: v.pipe(
          v.string(),
          v.description(
            'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
          ),
        ),
      }),
    ),
    v.description('A version of the Android OS.'),
  ),
  v.metadata({ ref: 'AndroidVersion' }),
)

export type AndroidVersion = v.InferOutput<typeof AndroidVersionSchema>

export const AndroidDeviceCatalogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        models: v.pipe(
          v.array(AndroidModelSchema),
          v.description('The set of supported Android device models.'),
        ),
        runtimeConfiguration: v.pipe(
          AndroidRuntimeConfigurationSchema,
          v.description('The set of supported runtime configurations.'),
        ),
        versions: v.pipe(
          v.array(AndroidVersionSchema),
          v.description('The set of supported Android OS versions.'),
        ),
      }),
    ),
    v.description('The currently supported Android devices.'),
  ),
  v.metadata({ ref: 'AndroidDeviceCatalog' }),
)

export type AndroidDeviceCatalog = v.InferOutput<typeof AndroidDeviceCatalogSchema>

export const AndroidDeviceListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidDevices: v.pipe(
          v.array(AndroidDeviceSchema),
          v.description('Required. A list of Android devices.'),
        ),
      }),
    ),
    v.description('A list of Android device configurations in which the test is to be executed.'),
  ),
  v.metadata({ ref: 'AndroidDeviceList' }),
)

export type AndroidDeviceList = v.InferOutput<typeof AndroidDeviceListSchema>

export const FileReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsPath: v.pipe(
          v.string(),
          v.description(
            'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
          ),
        ),
      }),
    ),
    v.description('A reference to a file, used for user inputs.'),
  ),
  v.metadata({ ref: 'FileReference' }),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const AppBundleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bundleLocation: v.pipe(
          FileReferenceSchema,
          v.description('.aab file representing the app bundle under test.'),
        ),
      }),
    ),
    v.description(
      'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
    ),
  ),
  v.metadata({ ref: 'AppBundle' }),
)

export type AppBundle = v.InferOutput<typeof AppBundleSchema>

export const TestTargetsForShardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testTargets: v.pipe(
          v.array(v.string()),
          v.description(
            'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
          ),
        ),
      }),
    ),
    v.description('Test targets for a shard.'),
  ),
  v.metadata({ ref: 'TestTargetsForShard' }),
)

export type TestTargetsForShard = v.InferOutput<typeof TestTargetsForShardSchema>

export const ManualShardingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testTargetsForShard: v.pipe(
          v.array(TestTargetsForShardSchema),
          v.description(
            'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
          ),
        ),
      }),
    ),
    v.description(
      'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
    ),
  ),
  v.metadata({ ref: 'ManualSharding' }),
)

export type ManualSharding = v.InferOutput<typeof ManualShardingSchema>

export const UniformShardingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        numShards: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
          ),
        ),
      }),
    ),
    v.description(
      'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
    ),
  ),
  v.metadata({ ref: 'UniformSharding' }),
)

export type UniformSharding = v.InferOutput<typeof UniformShardingSchema>

export const ShardingOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        manualSharding: v.pipe(
          ManualShardingSchema,
          v.description(
            'Shards test cases into the specified groups of packages, classes, and/or methods.',
          ),
        ),
        uniformSharding: v.pipe(
          UniformShardingSchema,
          v.description('Uniformly shards test cases given a total number of shards.'),
        ),
      }),
    ),
    v.description('Options for enabling sharding.'),
  ),
  v.metadata({ ref: 'ShardingOption' }),
)

export type ShardingOption = v.InferOutput<typeof ShardingOptionSchema>

export const AndroidInstrumentationTestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appApk: v.pipe(
          FileReferenceSchema,
          v.description('The APK for the application under test.'),
        ),
        appBundle: v.pipe(
          AppBundleSchema,
          v.description('A multi-apk app bundle for the application under test.'),
        ),
        appPackageId: v.pipe(
          v.string(),
          v.description(
            "The java package for the application under test. The default value is determined by examining the application's manifest.",
          ),
        ),
        orchestratorOption: v.pipe(
          v.picklist([
            'ORCHESTRATOR_OPTION_UNSPECIFIED',
            'USE_ORCHESTRATOR',
            'DO_NOT_USE_ORCHESTRATOR',
          ]),
          v.description(
            'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
          ),
        ),
        shardingOption: v.pipe(
          ShardingOptionSchema,
          v.description('The option to run tests in multiple shards in parallel.'),
        ),
        testApk: v.pipe(
          FileReferenceSchema,
          v.description('Required. The APK containing the test code to be executed.'),
        ),
        testPackageId: v.pipe(
          v.string(),
          v.description(
            "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
          ),
        ),
        testRunnerClass: v.pipe(
          v.string(),
          v.description(
            "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
          ),
        ),
        testTargets: v.pipe(
          v.array(v.string()),
          v.description(
            'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
          ),
        ),
      }),
    ),
    v.description(
      'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
    ),
  ),
  v.metadata({ ref: 'AndroidInstrumentationTest' }),
)

export type AndroidInstrumentationTest = v.InferOutput<typeof AndroidInstrumentationTestSchema>

export const AndroidMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidModelIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        androidVersionIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        locales: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        orientations: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
      }),
    ),
    v.description(
      'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
    ),
  ),
  v.metadata({ ref: 'AndroidMatrix' }),
)

export type AndroidMatrix = v.InferOutput<typeof AndroidMatrixSchema>

export const RoboDirectiveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionType: v.pipe(
          v.picklist(['ACTION_TYPE_UNSPECIFIED', 'SINGLE_CLICK', 'ENTER_TEXT', 'IGNORE']),
          v.description(
            'Required. The type of action that Robo should perform on the specified element.',
          ),
        ),
        inputText: v.pipe(
          v.string(),
          v.description(
            'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
          ),
        ),
      }),
    ),
    v.description(
      'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
    ),
  ),
  v.metadata({ ref: 'RoboDirective' }),
)

export type RoboDirective = v.InferOutput<typeof RoboDirectiveSchema>

export const LauncherActivityIntentSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Specifies an intent that starts the main launcher activity.'),
  ),
  v.metadata({ ref: 'LauncherActivityIntent' }),
)

export type LauncherActivityIntent = v.InferOutput<typeof LauncherActivityIntentSchema>

export const StartActivityIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('Action name. Required for START_ACTIVITY.')),
        categories: v.pipe(
          v.array(v.string()),
          v.description('Intent categories to set on the intent.'),
        ),
        uri: v.pipe(v.string(), v.description('URI for the action.')),
      }),
    ),
    v.description('A starting intent specified by an action, uri, and categories.'),
  ),
  v.metadata({ ref: 'StartActivityIntent' }),
)

export type StartActivityIntent = v.InferOutput<typeof StartActivityIntentSchema>

export const RoboStartingIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        launcherActivity: v.pipe(
          LauncherActivityIntentSchema,
          v.description('An intent that starts the main launcher activity.'),
        ),
        startActivity: v.pipe(
          StartActivityIntentSchema,
          v.description('An intent that starts an activity with specific details.'),
        ),
        timeout: v.pipe(v.string(), v.description('Timeout in seconds for each intent.')),
      }),
    ),
    v.description('Message for specifying the start activities to crawl.'),
  ),
  v.metadata({ ref: 'RoboStartingIntent' }),
)

export type RoboStartingIntent = v.InferOutput<typeof RoboStartingIntentSchema>

export const AndroidRoboTestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appApk: v.pipe(
          FileReferenceSchema,
          v.description('The APK for the application under test.'),
        ),
        appBundle: v.pipe(
          AppBundleSchema,
          v.description('A multi-apk app bundle for the application under test.'),
        ),
        appInitialActivity: v.pipe(
          v.string(),
          v.description('The initial activity that should be used to start the app.'),
        ),
        appPackageId: v.pipe(
          v.string(),
          v.description(
            "The java package for the application under test. The default value is determined by examining the application's manifest.",
          ),
        ),
        maxDepth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
          ),
        ),
        maxSteps: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The max number of steps Robo can execute. Default is no limit.'),
        ),
        roboDirectives: v.pipe(
          v.array(RoboDirectiveSchema),
          v.description(
            'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
          ),
        ),
        roboMode: v.pipe(
          v.picklist(['ROBO_MODE_UNSPECIFIED', 'ROBO_VERSION_1', 'ROBO_VERSION_2']),
          v.description(
            'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
          ),
        ),
        roboScript: v.pipe(
          FileReferenceSchema,
          v.description(
            'A JSON file with a sequence of actions Robo should perform as a prologue for the crawl.',
          ),
        ),
        startingIntents: v.pipe(
          v.array(RoboStartingIntentSchema),
          v.description(
            'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
          ),
        ),
      }),
    ),
    v.description(
      'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
    ),
  ),
  v.metadata({ ref: 'AndroidRoboTest' }),
)

export type AndroidRoboTest = v.InferOutput<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appApk: v.pipe(
          FileReferenceSchema,
          v.description('The APK for the application under test.'),
        ),
        appBundle: v.pipe(
          AppBundleSchema,
          v.description('A multi-apk app bundle for the application under test.'),
        ),
        appPackageId: v.pipe(
          v.string(),
          v.description(
            "The java package for the application under test. The default is determined by examining the application's manifest.",
          ),
        ),
        scenarioLabels: v.pipe(
          v.array(v.string()),
          v.description(
            "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
          ),
        ),
        scenarios: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
          ),
        ),
      }),
    ),
    v.description(
      'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
    ),
  ),
  v.metadata({ ref: 'AndroidTestLoop' }),
)

export type AndroidTestLoop = v.InferOutput<typeof AndroidTestLoopSchema>

export const ApkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location: v.pipe(
          FileReferenceSchema,
          v.description('The path to an APK to be installed on the device before the test begins.'),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
          ),
        ),
      }),
    ),
    v.description('An Android package file to install.'),
  ),
  v.metadata({ ref: 'Apk' }),
)

export type Apk = v.InferOutput<typeof ApkSchema>

export const IntentFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionNames: v.pipe(
          v.array(v.string()),
          v.description('The android:name value of the tag.'),
        ),
        categoryNames: v.pipe(
          v.array(v.string()),
          v.description('The android:name value of the tag.'),
        ),
        mimeType: v.pipe(v.string(), v.description('The android:mimeType value of the tag.')),
      }),
    ),
    v.description(
      'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
    ),
  ),
  v.metadata({ ref: 'IntentFilter' }),
)

export type IntentFilter = v.InferOutput<typeof IntentFilterSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The android:name value')),
        value: v.pipe(v.string(), v.description('The android:value value')),
      }),
    ),
    v.description(
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
    ),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const UsesFeatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isRequired: v.pipe(v.boolean(), v.description('The android:required value')),
        name: v.pipe(v.string(), v.description('The android:name value')),
      }),
    ),
    v.description(
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
    ),
  ),
  v.metadata({ ref: 'UsesFeature' }),
)

export type UsesFeature = v.InferOutput<typeof UsesFeatureSchema>

export const ApkManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationLabel: v.pipe(
          v.string(),
          v.description('User-readable name for the application.'),
        ),
        intentFilters: v.array(IntentFilterSchema),
        maxSdkVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Maximum API level on which the application is designed to run.'),
        ),
        metadata: v.pipe(
          v.array(MetadataSchema),
          v.description('Meta-data tags defined in the manifest.'),
        ),
        minSdkVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minimum API level required for the application to run.'),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            'Full Java-style package name for this application, e.g. "com.example.foo".',
          ),
        ),
        targetSdkVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the API Level on which the application is designed to run.'),
        ),
        usesFeature: v.pipe(
          v.array(UsesFeatureSchema),
          v.description('Feature usage tags defined in the manifest.'),
        ),
        usesPermission: v.pipe(
          v.array(v.string()),
          v.description('Permissions declared to be used by the application'),
        ),
        versionCode: v.pipe(
          v.string(),
          v.description('Version number used internally by the app.'),
        ),
        versionName: v.pipe(v.string(), v.description('Version number shown to users.')),
      }),
    ),
    v.description(
      'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
    ),
  ),
  v.metadata({ ref: 'ApkManifest' }),
)

export type ApkManifest = v.InferOutput<typeof ApkManifestSchema>

export const ApkDetailSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ apkManifest: ApkManifestSchema })),
    v.description(
      'Android application details based on application manifest and apk archive contents.',
    ),
  ),
  v.metadata({ ref: 'ApkDetail' }),
)

export type ApkDetail = v.InferOutput<typeof ApkDetailSchema>

export const CancelTestMatrixResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testState: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
          ),
        ),
      }),
    ),
    v.description('Response containing the current state of the specified test matrix.'),
  ),
  v.metadata({ ref: 'CancelTestMatrixResponse' }),
)

export type CancelTestMatrixResponse = v.InferOutput<typeof CancelTestMatrixResponseSchema>

export const ClientInfoDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('Required. The key of detailed client information.')),
        value: v.pipe(
          v.string(),
          v.description('Required. The value of detailed client information.'),
        ),
      }),
    ),
    v.description(
      "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
    ),
  ),
  v.metadata({ ref: 'ClientInfoDetail' }),
)

export type ClientInfoDetail = v.InferOutput<typeof ClientInfoDetailSchema>

export const ClientInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientInfoDetails: v.pipe(
          v.array(ClientInfoDetailSchema),
          v.description('The list of detailed information about client.'),
        ),
        name: v.pipe(v.string(), v.description('Required. Client name, such as gcloud.')),
      }),
    ),
    v.description('Information about the client which invoked the test.'),
  ),
  v.metadata({ ref: 'ClientInfo' }),
)

export type ClientInfo = v.InferOutput<typeof ClientInfoSchema>

export const ObbFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        obb: v.pipe(
          FileReferenceSchema,
          v.description('Required. Opaque Binary Blob (OBB) file(s) to install on the device.'),
        ),
        obbFileName: v.pipe(
          v.string(),
          v.description(
            'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
          ),
        ),
      }),
    ),
    v.description('An opaque binary blob file to install on the device before the test starts.'),
  ),
  v.metadata({ ref: 'ObbFile' }),
)

export type ObbFile = v.InferOutput<typeof ObbFileSchema>

export const RegularFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(FileReferenceSchema, v.description('Required. The source file.')),
        devicePath: v.pipe(
          v.string(),
          v.description(
            'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
          ),
        ),
      }),
    ),
    v.description('A file or directory to install on the device before the test starts.'),
  ),
  v.metadata({ ref: 'RegularFile' }),
)

export type RegularFile = v.InferOutput<typeof RegularFileSchema>

export const DeviceFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        obbFile: v.pipe(ObbFileSchema, v.description('A reference to an opaque binary blob file.')),
        regularFile: v.pipe(RegularFileSchema, v.description('A reference to a regular file.')),
      }),
    ),
    v.description('A single device file description.'),
  ),
  v.metadata({ ref: 'DeviceFile' }),
)

export type DeviceFile = v.InferOutput<typeof DeviceFileSchema>

export const DeviceIpBlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addedDate: v.pipe(
          DateSchema,
          v.description('The date this block was added to Firebase Test Lab'),
        ),
        block: v.pipe(
          v.string(),
          v.description('An IP address block in CIDR notation eg: 34.68.194.64/29'),
        ),
        form: v.pipe(
          v.picklist(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR']),
          v.description('Whether this block is used by physical or virtual devices'),
        ),
      }),
    ),
    v.description('A single device IP block'),
  ),
  v.metadata({ ref: 'DeviceIpBlock' }),
)

export type DeviceIpBlock = v.InferOutput<typeof DeviceIpBlockSchema>

export const DeviceIpBlockCatalogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ipBlocks: v.pipe(
          v.array(DeviceIpBlockSchema),
          v.description('The device IP blocks used by Firebase Test Lab'),
        ),
      }),
    ),
    v.description('List of IP blocks used by the Firebase Test Lab'),
  ),
  v.metadata({ ref: 'DeviceIpBlockCatalog' }),
)

export type DeviceIpBlockCatalog = v.InferOutput<typeof DeviceIpBlockCatalogSchema>

export const IosDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iosModelId: v.pipe(
          v.string(),
          v.description(
            'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        iosVersionId: v.pipe(
          v.string(),
          v.description(
            'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
        orientation: v.pipe(
          v.string(),
          v.description(
            'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
          ),
        ),
      }),
    ),
    v.description('A single iOS device.'),
  ),
  v.metadata({ ref: 'IosDevice' }),
)

export type IosDevice = v.InferOutput<typeof IosDeviceSchema>

export const EnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidDevice: v.pipe(
          AndroidDeviceSchema,
          v.description('An Android device which must be used with an Android test.'),
        ),
        iosDevice: v.pipe(
          IosDeviceSchema,
          v.description('An iOS device which must be used with an iOS test.'),
        ),
      }),
    ),
    v.description('The environment in which the test is run.'),
  ),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const IosDeviceListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iosDevices: v.pipe(
          v.array(IosDeviceSchema),
          v.description('Required. A list of iOS devices.'),
        ),
      }),
    ),
    v.description('A list of iOS device configurations in which the test is to be executed.'),
  ),
  v.metadata({ ref: 'IosDeviceList' }),
)

export type IosDeviceList = v.InferOutput<typeof IosDeviceListSchema>

export const EnvironmentMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidDeviceList: v.pipe(
          AndroidDeviceListSchema,
          v.description(
            'A list of Android devices; the test will be run only on the specified devices.',
          ),
        ),
        androidMatrix: v.pipe(AndroidMatrixSchema, v.description('A matrix of Android devices.')),
        iosDeviceList: v.pipe(IosDeviceListSchema, v.description('A list of iOS devices.')),
      }),
    ),
    v.description('The matrix of environments in which the test is to be executed.'),
  ),
  v.metadata({ ref: 'EnvironmentMatrix' }),
)

export type EnvironmentMatrix = v.InferOutput<typeof EnvironmentMatrixSchema>

export const EnvironmentVariableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('Key for the environment variable.')),
        value: v.pipe(v.string(), v.description('Value for the environment variable.')),
      }),
    ),
    v.description('A key-value pair passed as an environment variable to the test.'),
  ),
  v.metadata({ ref: 'EnvironmentVariable' }),
)

export type EnvironmentVariable = v.InferOutput<typeof EnvironmentVariableSchema>

export const GetApkDetailsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apkDetail: v.pipe(ApkDetailSchema, v.description('Details of the Android APK.')),
      }),
    ),
    v.description('Response containing the details of the specified Android application APK.'),
  ),
  v.metadata({ ref: 'GetApkDetailsResponse' }),
)

export type GetApkDetailsResponse = v.InferOutput<typeof GetApkDetailsResponseSchema>

export const GoogleCloudStorageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsPath: v.pipe(
          v.string(),
          v.description(
            'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
          ),
        ),
      }),
    ),
    v.description('A storage location within Google cloud storage (GCS).'),
  ),
  v.metadata({ ref: 'GoogleCloudStorage' }),
)

export type GoogleCloudStorage = v.InferOutput<typeof GoogleCloudStorageSchema>

export const PerIosVersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceCapacity: v.pipe(
          v.picklist([
            'DEVICE_CAPACITY_UNSPECIFIED',
            'DEVICE_CAPACITY_HIGH',
            'DEVICE_CAPACITY_MEDIUM',
            'DEVICE_CAPACITY_LOW',
            'DEVICE_CAPACITY_NONE',
          ]),
          v.description('The number of online devices for an iOS version.'),
        ),
        versionId: v.pipe(v.string(), v.description('An iOS version.')),
      }),
    ),
    v.description('A version-specific information of an iOS model.'),
  ),
  v.metadata({ ref: 'PerIosVersionInfo' }),
)

export type PerIosVersionInfo = v.InferOutput<typeof PerIosVersionInfoSchema>

export const IosModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceCapabilities: v.pipe(
          v.array(v.string()),
          v.description(
            'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
          ),
        ),
        formFactor: v.pipe(
          v.picklist(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE']),
          v.description('Whether this device is a phone, tablet, wearable, etc.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
          ),
        ),
        perVersionInfo: v.pipe(
          v.array(PerIosVersionInfoSchema),
          v.description('Version-specific information of an iOS model.'),
        ),
        screenDensity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen density in DPI.'),
        ),
        screenX: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen size in the horizontal (X) dimension measured in pixels.'),
        ),
        screenY: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Screen size in the vertical (Y) dimension measured in pixels.'),
        ),
        supportedVersionIds: v.pipe(
          v.array(v.string()),
          v.description('The set of iOS major software versions this device supports.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Examples: "default", "preview", "deprecated".'),
        ),
      }),
    ),
    v.description('A description of an iOS device tests may be run on.'),
  ),
  v.metadata({ ref: 'IosModel' }),
)

export type IosModel = v.InferOutput<typeof IosModelSchema>

export const IosRuntimeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locales: v.pipe(v.array(LocaleSchema), v.description('The set of available locales.')),
        orientations: v.pipe(
          v.array(OrientationSchema),
          v.description('The set of available orientations.'),
        ),
      }),
    ),
    v.description('iOS configuration that can be selected at the time a test is run.'),
  ),
  v.metadata({ ref: 'IosRuntimeConfiguration' }),
)

export type IosRuntimeConfiguration = v.InferOutput<typeof IosRuntimeConfigurationSchema>

export const IosVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
          ),
        ),
        majorVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the major iOS version. Examples: "8", "9".'),
        ),
        minorVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minor iOS version. Examples: "1", "2".'),
        ),
        supportedXcodeVersionIds: v.pipe(
          v.array(v.string()),
          v.description('The available Xcode versions for this version.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this dimension. Examples: "default", "preview", "deprecated".'),
        ),
      }),
    ),
    v.description('An iOS version.'),
  ),
  v.metadata({ ref: 'IosVersion' }),
)

export type IosVersion = v.InferOutput<typeof IosVersionSchema>

export const XcodeVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for this Xcode version. Example: "default".'),
        ),
        version: v.pipe(v.string(), v.description('The id for this version. Example: "9.2".')),
      }),
    ),
    v.description('An Xcode version that an iOS version is compatible with.'),
  ),
  v.metadata({ ref: 'XcodeVersion' }),
)

export type XcodeVersion = v.InferOutput<typeof XcodeVersionSchema>

export const IosDeviceCatalogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        models: v.pipe(
          v.array(IosModelSchema),
          v.description('The set of supported iOS device models.'),
        ),
        runtimeConfiguration: v.pipe(
          IosRuntimeConfigurationSchema,
          v.description('The set of supported runtime configurations.'),
        ),
        versions: v.pipe(
          v.array(IosVersionSchema),
          v.description('The set of supported iOS software versions.'),
        ),
        xcodeVersions: v.pipe(
          v.array(XcodeVersionSchema),
          v.description('The set of supported Xcode versions.'),
        ),
      }),
    ),
    v.description('The currently supported iOS devices.'),
  ),
  v.metadata({ ref: 'IosDeviceCatalog' }),
)

export type IosDeviceCatalog = v.InferOutput<typeof IosDeviceCatalogSchema>

export const IosDeviceFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bundleId: v.pipe(
          v.string(),
          v.description(
            'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
          ),
        ),
        content: v.pipe(FileReferenceSchema, v.description('The source file')),
        devicePath: v.pipe(
          v.string(),
          v.description(
            "Location of the file on the device, inside the app's sandboxed filesystem",
          ),
        ),
      }),
    ),
    v.description('A file or directory to install on the device before the test starts.'),
  ),
  v.metadata({ ref: 'IosDeviceFile' }),
)

export type IosDeviceFile = v.InferOutput<typeof IosDeviceFileSchema>

export const IosTestLoopSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appBundleId: v.pipe(
          v.string(),
          v.description('Output only. The bundle id for the application under test.'),
        ),
        appIpa: v.pipe(
          FileReferenceSchema,
          v.description('Required. The .ipa of the application to test.'),
        ),
        scenarios: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
          ),
        ),
      }),
    ),
    v.description(
      'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
    ),
  ),
  v.metadata({ ref: 'IosTestLoop' }),
)

export type IosTestLoop = v.InferOutput<typeof IosTestLoopSchema>

export const IosTestSetupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalIpas: v.pipe(
          v.array(FileReferenceSchema),
          v.description('iOS apps to install in addition to those being directly tested.'),
        ),
        networkProfile: v.pipe(
          v.string(),
          v.description(
            'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
          ),
        ),
        pullDirectories: v.pipe(
          v.array(IosDeviceFileSchema),
          v.description(
            "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
          ),
        ),
        pushFiles: v.pipe(
          v.array(IosDeviceFileSchema),
          v.description('List of files to push to the device before starting the test.'),
        ),
      }),
    ),
    v.description('A description of how to set up an iOS device prior to running the test.'),
  ),
  v.metadata({ ref: 'IosTestSetup' }),
)

export type IosTestSetup = v.InferOutput<typeof IosTestSetupSchema>

export const IosXcTestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appBundleId: v.pipe(
          v.string(),
          v.description('Output only. The bundle id for the application under test.'),
        ),
        testSpecialEntitlements: v.pipe(
          v.boolean(),
          v.description(
            'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
          ),
        ),
        testsZip: v.pipe(
          FileReferenceSchema,
          v.description(
            'Required. The .zip containing the .xctestrun file and the contents of the DerivedData/Build/Products directory. The .xctestrun file in this zip is ignored if the xctestrun field is specified.',
          ),
        ),
        xcodeVersion: v.pipe(
          v.string(),
          v.description(
            'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
          ),
        ),
        xctestrun: v.pipe(
          FileReferenceSchema,
          v.description(
            'An .xctestrun file that will override the .xctestrun file in the tests zip. Because the .xctestrun file contains environment variables along with test methods to run and/or ignore, this can be useful for sharding tests. Default is taken from the tests zip.',
          ),
        ),
      }),
    ),
    v.description(
      'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
    ),
  ),
  v.metadata({ ref: 'IosXcTest' }),
)

export type IosXcTest = v.InferOutput<typeof IosXcTestSchema>

export const TrafficRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandwidth: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bandwidth in kbits/second.'),
        ),
        burst: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Burst size in kbits.'),
        ),
        delay: v.pipe(v.string(), v.description('Packet delay, must be >= 0.')),
        packetDuplicationRatio: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Packet duplication ratio (0.0 - 1.0).'),
        ),
        packetLossRatio: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Packet loss ratio (0.0 - 1.0).'),
        ),
      }),
    ),
    v.description('Network emulation parameters.'),
  ),
  v.metadata({ ref: 'TrafficRule' }),
)

export type TrafficRule = v.InferOutput<typeof TrafficRuleSchema>

export const NetworkConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      downRule: v.pipe(
        TrafficRuleSchema,
        v.description('The emulation rule applying to the download traffic.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique opaque id for this network traffic configuration.'),
      ),
      upRule: v.pipe(
        TrafficRuleSchema,
        v.description('The emulation rule applying to the upload traffic.'),
      ),
    }),
  ),
  v.metadata({ ref: 'NetworkConfiguration' }),
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const NetworkConfigurationCatalogSchema = v.pipe(
  v.partial(v.object({ configurations: v.array(NetworkConfigurationSchema) })),
  v.metadata({ ref: 'NetworkConfigurationCatalog' }),
)

export type NetworkConfigurationCatalog = v.InferOutput<typeof NetworkConfigurationCatalogSchema>

export const ProvidedSoftwareCatalogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidxOrchestratorVersion: v.pipe(
          v.string(),
          v.description(
            'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
          ),
        ),
        orchestratorVersion: v.pipe(
          v.string(),
          v.description(
            'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
          ),
        ),
      }),
    ),
    v.description('The currently provided software environment on the devices under test.'),
  ),
  v.metadata({ ref: 'ProvidedSoftwareCatalog' }),
)

export type ProvidedSoftwareCatalog = v.InferOutput<typeof ProvidedSoftwareCatalogSchema>

export const ToolResultsExecutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        executionId: v.pipe(v.string(), v.description('Output only. A tool results execution ID.')),
        historyId: v.pipe(v.string(), v.description('Output only. A tool results history ID.')),
        projectId: v.pipe(
          v.string(),
          v.description('Output only. The cloud project that owns the tool results execution.'),
        ),
      }),
    ),
    v.description(
      'Represents a tool results execution resource. This has the results of a TestMatrix.',
    ),
  ),
  v.metadata({ ref: 'ToolResultsExecution' }),
)

export type ToolResultsExecution = v.InferOutput<typeof ToolResultsExecutionSchema>

export const ToolResultsHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        historyId: v.pipe(v.string(), v.description('Required. A tool results history ID.')),
        projectId: v.pipe(
          v.string(),
          v.description('Required. The cloud project that owns the tool results history.'),
        ),
      }),
    ),
    v.description('Represents a tool results history resource.'),
  ),
  v.metadata({ ref: 'ToolResultsHistory' }),
)

export type ToolResultsHistory = v.InferOutput<typeof ToolResultsHistorySchema>

export const ResultStorageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        googleCloudStorage: v.pipe(GoogleCloudStorageSchema, v.description('Required.')),
        resultsUrl: v.pipe(
          v.string(),
          v.description('Output only. URL to the results in the Firebase Web Console.'),
        ),
        toolResultsExecution: v.pipe(
          ToolResultsExecutionSchema,
          v.description('Output only. The tool results execution that results are written to.'),
        ),
        toolResultsHistory: v.pipe(
          ToolResultsHistorySchema,
          v.description(
            'The tool results history that contains the tool results execution that results are written to. If not provided, the service will choose an appropriate value.',
          ),
        ),
      }),
    ),
    v.description('Locations where the results of running the test are stored.'),
  ),
  v.metadata({ ref: 'ResultStorage' }),
)

export type ResultStorage = v.InferOutput<typeof ResultStorageSchema>

export const ShardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        numShards: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. The total number of shards.'),
        ),
        shardIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. The index of the shard among all the shards.'),
        ),
        testTargetsForShard: v.pipe(
          TestTargetsForShardSchema,
          v.description('Output only. Test targets for each shard. Only set for manual sharding.'),
        ),
      }),
    ),
    v.description('Output only. Details about the shard.'),
  ),
  v.metadata({ ref: 'Shard' }),
)

export type Shard = v.InferOutput<typeof ShardSchema>

export const SystraceSetupSchema = v.pipe(
  v.partial(
    v.object({
      durationSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SystraceSetup' }),
)

export type SystraceSetup = v.InferOutput<typeof SystraceSetupSchema>

export const TestDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorMessage: v.pipe(
          v.string(),
          v.description(
            'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
          ),
        ),
        progressMessages: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
          ),
        ),
      }),
    ),
    v.description('Additional details about the progress of the running test.'),
  ),
  v.metadata({ ref: 'TestDetails' }),
)

export type TestDetails = v.InferOutput<typeof TestDetailsSchema>

export const TestEnvironmentCatalogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidDeviceCatalog: v.pipe(
          AndroidDeviceCatalogSchema,
          v.description('Supported Android devices.'),
        ),
        deviceIpBlockCatalog: v.pipe(
          DeviceIpBlockCatalogSchema,
          v.description('The IP blocks used by devices in the test environment.'),
        ),
        iosDeviceCatalog: v.pipe(IosDeviceCatalogSchema, v.description('Supported iOS devices.')),
        networkConfigurationCatalog: v.pipe(
          NetworkConfigurationCatalogSchema,
          v.description('Supported network configurations.'),
        ),
        softwareCatalog: v.pipe(
          ProvidedSoftwareCatalogSchema,
          v.description('The software test environment provided by TestExecutionService.'),
        ),
      }),
    ),
    v.description('A description of a test environment.'),
  ),
  v.metadata({ ref: 'TestEnvironmentCatalog' }),
)

export type TestEnvironmentCatalog = v.InferOutput<typeof TestEnvironmentCatalogSchema>

export const TestSetupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        account: v.pipe(
          AccountSchema,
          v.description(
            'The device will be logged in on this account for the duration of the test.',
          ),
        ),
        additionalApks: v.pipe(
          v.array(ApkSchema),
          v.description(
            'APKs to install in addition to those being directly tested. Currently capped at 100.',
          ),
        ),
        directoriesToPull: v.pipe(
          v.array(v.string()),
          v.description(
            'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
          ),
        ),
        dontAutograntPermissions: v.pipe(
          v.boolean(),
          v.description('Whether to prevent all runtime permissions to be granted at app install'),
        ),
        environmentVariables: v.pipe(
          v.array(EnvironmentVariableSchema),
          v.description(
            'Environment variables to set for the test (only applicable for instrumentation tests).',
          ),
        ),
        filesToPush: v.pipe(
          v.array(DeviceFileSchema),
          v.description('List of files to push to the device before starting the test.'),
        ),
        networkProfile: v.pipe(
          v.string(),
          v.description(
            'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
          ),
        ),
        systrace: v.pipe(
          SystraceSetupSchema,
          v.description(
            'Systrace configuration for the run. Deprecated: Systrace used Python 2 which was sunsetted on 2020-01-01. Systrace is no longer supported in the Cloud Testing API, and no Systrace file will be provided in the results.',
          ),
        ),
      }),
    ),
    v.description('A description of how to set up the Android device prior to running the test.'),
  ),
  v.metadata({ ref: 'TestSetup' }),
)

export type TestSetup = v.InferOutput<typeof TestSetupSchema>

export const TestSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidInstrumentationTest: v.pipe(
          AndroidInstrumentationTestSchema,
          v.description('An Android instrumentation test.'),
        ),
        androidRoboTest: v.pipe(AndroidRoboTestSchema, v.description('An Android robo test.')),
        androidTestLoop: v.pipe(
          AndroidTestLoopSchema,
          v.description('An Android Application with a Test Loop.'),
        ),
        disablePerformanceMetrics: v.pipe(
          v.boolean(),
          v.description('Disables performance metrics recording. May reduce test latency.'),
        ),
        disableVideoRecording: v.pipe(
          v.boolean(),
          v.description('Disables video recording. May reduce test latency.'),
        ),
        iosTestLoop: v.pipe(
          IosTestLoopSchema,
          v.description('An iOS application with a test loop.'),
        ),
        iosTestSetup: v.pipe(IosTestSetupSchema, v.description('Test setup requirements for iOS.')),
        iosXcTest: v.pipe(IosXcTestSchema, v.description('An iOS XCTest, via an .xctestrun file.')),
        testSetup: v.pipe(
          TestSetupSchema,
          v.description(
            'Test setup requirements for Android e.g. files to install, bootstrap scripts.',
          ),
        ),
        testTimeout: v.pipe(
          v.string(),
          v.description(
            'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
          ),
        ),
      }),
    ),
    v.description('A description of how to run the test.'),
  ),
  v.metadata({ ref: 'TestSpecification' }),
)

export type TestSpecification = v.InferOutput<typeof TestSpecificationSchema>

export const ToolResultsStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        executionId: v.pipe(v.string(), v.description('Output only. A tool results execution ID.')),
        historyId: v.pipe(v.string(), v.description('Output only. A tool results history ID.')),
        projectId: v.pipe(
          v.string(),
          v.description('Output only. The cloud project that owns the tool results step.'),
        ),
        stepId: v.pipe(v.string(), v.description('Output only. A tool results step ID.')),
      }),
    ),
    v.description(
      'Represents a tool results step resource. This has the results of a TestExecution.',
    ),
  ),
  v.metadata({ ref: 'ToolResultsStep' }),
)

export type ToolResultsStep = v.InferOutput<typeof ToolResultsStepSchema>

export const TestExecutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        environment: v.pipe(
          EnvironmentSchema,
          v.description('Output only. How the host machine(s) are configured.'),
        ),
        id: v.pipe(v.string(), v.description('Output only. Unique id set by the service.')),
        matrixId: v.pipe(
          v.string(),
          v.description('Output only. Id of the containing TestMatrix.'),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('Output only. The cloud project that owns the test execution.'),
        ),
        shard: v.pipe(ShardSchema, v.description('Output only. Details about the shard.')),
        state: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Indicates the current progress of the test execution (e.g., FINISHED).',
          ),
        ),
        testDetails: v.pipe(
          TestDetailsSchema,
          v.description('Output only. Additional details about the running test.'),
        ),
        testSpecification: v.pipe(
          TestSpecificationSchema,
          v.description('Output only. How to run the test.'),
        ),
        timestamp: v.pipe(
          v.string(),
          v.description('Output only. The time this test execution was initially created.'),
        ),
        toolResultsStep: v.pipe(
          ToolResultsStepSchema,
          v.description('Output only. Where the results for this execution are written.'),
        ),
      }),
    ),
    v.description('A single test executed in a single environment.'),
  ),
  v.metadata({ ref: 'TestExecution' }),
)

export type TestExecution = v.InferOutput<typeof TestExecutionSchema>

export const TestMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientInfo: v.pipe(
          ClientInfoSchema,
          v.description('Information about the client which invoked the test.'),
        ),
        environmentMatrix: v.pipe(
          EnvironmentMatrixSchema,
          v.description('Required. The devices the tests are being executed on.'),
        ),
        failFast: v.pipe(
          v.boolean(),
          v.description(
            'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
          ),
        ),
        flakyTestAttempts: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
          ),
        ),
        invalidMatrixDetails: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
          ),
        ),
        outcomeSummary: v.pipe(
          v.picklist([
            'OUTCOME_SUMMARY_UNSPECIFIED',
            'SUCCESS',
            'FAILURE',
            'INCONCLUSIVE',
            'SKIPPED',
          ]),
          v.description(
            'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('The cloud project that owns the test matrix.'),
        ),
        resultStorage: v.pipe(
          ResultStorageSchema,
          v.description('Required. Where the results for the matrix are written.'),
        ),
        state: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. Indicates the current progress of the test matrix.'),
        ),
        testExecutions: v.pipe(
          v.array(TestExecutionSchema),
          v.description(
            'Output only. The list of test executions that the service creates for this matrix.',
          ),
        ),
        testMatrixId: v.pipe(
          v.string(),
          v.description('Output only. Unique id set by the service.'),
        ),
        testSpecification: v.pipe(
          TestSpecificationSchema,
          v.description('Required. How to run the test.'),
        ),
        timestamp: v.pipe(
          v.string(),
          v.description('Output only. The time this test matrix was initially created.'),
        ),
      }),
    ),
    v.description(
      'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
    ),
  ),
  v.metadata({ ref: 'TestMatrix' }),
)

export type TestMatrix = v.InferOutput<typeof TestMatrixSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
