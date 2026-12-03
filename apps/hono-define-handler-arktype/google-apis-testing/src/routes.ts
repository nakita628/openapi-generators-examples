import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleAutoSchema = type({}).describe(
  'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
)

export type GoogleAuto = typeof GoogleAutoSchema.infer

export const AccountSchema = type({
  'googleAuto?': GoogleAutoSchema.describe('An automatic google login account.'),
}).describe('Identifies an account and how to log into it.')

export type Account = typeof AccountSchema.infer

export const AndroidDeviceSchema = type({
  'androidModelId?': type('string').describe(
    'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'androidVersionId?': type('string').describe(
    'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'locale?': type('string').describe(
    'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'orientation?': type('string').describe(
    'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
}).describe('A single Android device.')

export type AndroidDevice = typeof AndroidDeviceSchema.infer

export const PerAndroidVersionInfoSchema = type({
  'deviceCapacity?': type(
    "'DEVICE_CAPACITY_UNSPECIFIED' | 'DEVICE_CAPACITY_HIGH' | 'DEVICE_CAPACITY_MEDIUM' | 'DEVICE_CAPACITY_LOW' | 'DEVICE_CAPACITY_NONE'",
  ).describe('The number of online devices for an Android version.'),
  'versionId?': type('string').describe('An Android version.'),
}).describe('A version-specific information of an Android model.')

export type PerAndroidVersionInfo = typeof PerAndroidVersionInfoSchema.infer

export const AndroidModelSchema = type({
  'brand?': type('string').describe(
    'The company that this device is branded with. Example: "Google", "Samsung".',
  ),
  'codename?': type('string').describe(
    'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
  ),
  'form?': type("'DEVICE_FORM_UNSPECIFIED' | 'VIRTUAL' | 'PHYSICAL' | 'EMULATOR'").describe(
    'Whether this device is virtual or physical.',
  ),
  'formFactor?': type(
    "'DEVICE_FORM_FACTOR_UNSPECIFIED' | 'PHONE' | 'TABLET' | 'WEARABLE'",
  ).describe('Whether this device is a phone, tablet, wearable, etc.'),
  'id?': type('string').describe(
    'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
  ),
  'lowFpsVideoRecording?': type('boolean').describe(
    'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
  ),
  'manufacturer?': type('string').describe('The manufacturer of this device.'),
  'name?': type('string').describe(
    'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
  ),
  'perVersionInfo?': type(PerAndroidVersionInfoSchema)
    .array()
    .describe('Version-specific information of an Android model.'),
  'screenDensity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen density in DPI. This corresponds to ro.sf.lcd_density',
  ),
  'screenX?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen size in the horizontal (X) dimension measured in pixels.',
  ),
  'screenY?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen size in the vertical (Y) dimension measured in pixels.',
  ),
  'supportedAbis?': type('string[]').describe(
    'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
  ),
  'supportedVersionIds?': type('string[]').describe(
    'The set of Android versions this device supports.',
  ),
  'tags?': type('string[]').describe(
    'Tags for this dimension. Examples: "default", "preview", "deprecated".',
  ),
  'thumbnailUrl?': type('string').describe('URL of a thumbnail image (photo) of the device.'),
}).describe('A description of an Android device tests may be run on.')

export type AndroidModel = typeof AndroidModelSchema.infer

export const LocaleSchema = type({
  'id?': type('string').describe('The id for this locale. Example: "en_US".'),
  'name?': type('string').describe(
    'A human-friendly name for this language/locale. Example: "English".',
  ),
  'region?': type('string').describe(
    'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
  ),
  'tags?': type('string[]').describe('Tags for this dimension. Example: "default".'),
}).describe('A location/region designation for language.')

export type Locale = typeof LocaleSchema.infer

export const OrientationSchema = type({
  'id?': type('string').describe('The id for this orientation. Example: "portrait".'),
  'name?': type('string').describe(
    'A human-friendly name for this orientation. Example: "portrait".',
  ),
  'tags?': type('string[]').describe('Tags for this dimension. Example: "default".'),
}).describe('Screen orientation of the device.')

export type Orientation = typeof OrientationSchema.infer

export const AndroidRuntimeConfigurationSchema = type({
  'locales?': type(LocaleSchema).array().describe('The set of available locales.'),
  'orientations?': type(OrientationSchema).array().describe('The set of available orientations.'),
}).describe('Android configuration that can be selected at the time a test is run.')

export type AndroidRuntimeConfiguration = typeof AndroidRuntimeConfigurationSchema.infer

export const DistributionSchema = type({
  'marketShare?': type('number').describe(
    'Output only. The estimated fraction (0-1) of the total market with this configuration.',
  ),
  'measurementTime?': type('string').describe(
    'Output only. The time this distribution was measured.',
  ),
}).describe(
  'Data about the relative number of devices running a given configuration of the Android platform.',
)

export type Distribution = typeof DistributionSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const AndroidVersionSchema = type({
  'apiLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The API level for this Android version. Examples: 18, 19.',
  ),
  'codeName?': type('string').describe(
    'The code name for this Android version. Examples: "JellyBean", "KitKat".',
  ),
  'distribution?': DistributionSchema.describe('Market share for this version.'),
  'id?': type('string').describe(
    'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
  ),
  'releaseDate?': DateSchema.describe(
    'The date this Android version became available in the market.',
  ),
  'tags?': type('string[]').describe(
    'Tags for this dimension. Examples: "default", "preview", "deprecated".',
  ),
  'versionString?': type('string').describe(
    'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
  ),
}).describe('A version of the Android OS.')

export type AndroidVersion = typeof AndroidVersionSchema.infer

export const AndroidDeviceCatalogSchema = type({
  'models?': type(AndroidModelSchema)
    .array()
    .describe('The set of supported Android device models.'),
  'runtimeConfiguration?': AndroidRuntimeConfigurationSchema.describe(
    'The set of supported runtime configurations.',
  ),
  'versions?': type(AndroidVersionSchema)
    .array()
    .describe('The set of supported Android OS versions.'),
}).describe('The currently supported Android devices.')

export type AndroidDeviceCatalog = typeof AndroidDeviceCatalogSchema.infer

export const AndroidDeviceListSchema = type({
  'androidDevices?': type(AndroidDeviceSchema)
    .array()
    .describe('Required. A list of Android devices.'),
}).describe('A list of Android device configurations in which the test is to be executed.')

export type AndroidDeviceList = typeof AndroidDeviceListSchema.infer

export const FileReferenceSchema = type({
  'gcsPath?': type('string').describe(
    'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
  ),
}).describe('A reference to a file, used for user inputs.')

export type FileReference = typeof FileReferenceSchema.infer

export const AppBundleSchema = type({
  'bundleLocation?': FileReferenceSchema.describe(
    '.aab file representing the app bundle under test.',
  ),
}).describe(
  'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
)

export type AppBundle = typeof AppBundleSchema.infer

export const TestTargetsForShardSchema = type({
  'testTargets?': type('string[]').describe(
    'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
  ),
}).describe('Test targets for a shard.')

export type TestTargetsForShard = typeof TestTargetsForShardSchema.infer

export const ManualShardingSchema = type({
  'testTargetsForShard?': type(TestTargetsForShardSchema)
    .array()
    .describe(
      'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
    ),
}).describe(
  'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
)

export type ManualSharding = typeof ManualShardingSchema.infer

export const UniformShardingSchema = type({
  'numShards?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
  ),
}).describe(
  'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
)

export type UniformSharding = typeof UniformShardingSchema.infer

export const ShardingOptionSchema = type({
  'manualSharding?': ManualShardingSchema.describe(
    'Shards test cases into the specified groups of packages, classes, and/or methods.',
  ),
  'uniformSharding?': UniformShardingSchema.describe(
    'Uniformly shards test cases given a total number of shards.',
  ),
}).describe('Options for enabling sharding.')

export type ShardingOption = typeof ShardingOptionSchema.infer

export const AndroidInstrumentationTestSchema = type({
  'appApk?': FileReferenceSchema.describe('The APK for the application under test.'),
  'appBundle?': AppBundleSchema.describe('A multi-apk app bundle for the application under test.'),
  'appPackageId?': type('string').describe(
    "The java package for the application under test. The default value is determined by examining the application's manifest.",
  ),
  'orchestratorOption?': type(
    "'ORCHESTRATOR_OPTION_UNSPECIFIED' | 'USE_ORCHESTRATOR' | 'DO_NOT_USE_ORCHESTRATOR'",
  ).describe(
    'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
  ),
  'shardingOption?': ShardingOptionSchema.describe(
    'The option to run tests in multiple shards in parallel.',
  ),
  'testApk?': FileReferenceSchema.describe(
    'Required. The APK containing the test code to be executed.',
  ),
  'testPackageId?': type('string').describe(
    "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
  ),
  'testRunnerClass?': type('string').describe(
    "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
  ),
  'testTargets?': type('string[]').describe(
    'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
  ),
}).describe(
  'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
)

export type AndroidInstrumentationTest = typeof AndroidInstrumentationTestSchema.infer

export const AndroidMatrixSchema = type({
  'androidModelIds?': type('string[]').describe(
    'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'androidVersionIds?': type('string[]').describe(
    'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'locales?': type('string[]').describe(
    'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'orientations?': type('string[]').describe(
    'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
}).describe(
  'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
)

export type AndroidMatrix = typeof AndroidMatrixSchema.infer

export const RoboDirectiveSchema = type({
  'actionType?': type(
    "'ACTION_TYPE_UNSPECIFIED' | 'SINGLE_CLICK' | 'ENTER_TEXT' | 'IGNORE'",
  ).describe('Required. The type of action that Robo should perform on the specified element.'),
  'inputText?': type('string').describe(
    'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
  ),
  'resourceName?': type('string').describe(
    'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
  ),
}).describe(
  'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
)

export type RoboDirective = typeof RoboDirectiveSchema.infer

export const LauncherActivityIntentSchema = type({}).describe(
  'Specifies an intent that starts the main launcher activity.',
)

export type LauncherActivityIntent = typeof LauncherActivityIntentSchema.infer

export const StartActivityIntentSchema = type({
  'action?': type('string').describe('Action name. Required for START_ACTIVITY.'),
  'categories?': type('string[]').describe('Intent categories to set on the intent.'),
  'uri?': type('string').describe('URI for the action.'),
}).describe('A starting intent specified by an action, uri, and categories.')

export type StartActivityIntent = typeof StartActivityIntentSchema.infer

export const RoboStartingIntentSchema = type({
  'launcherActivity?': LauncherActivityIntentSchema.describe(
    'An intent that starts the main launcher activity.',
  ),
  'startActivity?': StartActivityIntentSchema.describe(
    'An intent that starts an activity with specific details.',
  ),
  'timeout?': type('string').describe('Timeout in seconds for each intent.'),
}).describe('Message for specifying the start activities to crawl.')

export type RoboStartingIntent = typeof RoboStartingIntentSchema.infer

export const AndroidRoboTestSchema = type({
  'appApk?': FileReferenceSchema.describe('The APK for the application under test.'),
  'appBundle?': AppBundleSchema.describe('A multi-apk app bundle for the application under test.'),
  'appInitialActivity?': type('string').describe(
    'The initial activity that should be used to start the app.',
  ),
  'appPackageId?': type('string').describe(
    "The java package for the application under test. The default value is determined by examining the application's manifest.",
  ),
  'maxDepth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
  ),
  'maxSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of steps Robo can execute. Default is no limit.',
  ),
  'roboDirectives?': type(RoboDirectiveSchema)
    .array()
    .describe(
      'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
    ),
  'roboMode?': type("'ROBO_MODE_UNSPECIFIED' | 'ROBO_VERSION_1' | 'ROBO_VERSION_2'").describe(
    'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
  ),
  'roboScript?': FileReferenceSchema.describe(
    'A JSON file with a sequence of actions Robo should perform as a prologue for the crawl.',
  ),
  'startingIntents?': type(RoboStartingIntentSchema)
    .array()
    .describe(
      'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
    ),
}).describe(
  'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
)

export type AndroidRoboTest = typeof AndroidRoboTestSchema.infer

export const AndroidTestLoopSchema = type({
  'appApk?': FileReferenceSchema.describe('The APK for the application under test.'),
  'appBundle?': AppBundleSchema.describe('A multi-apk app bundle for the application under test.'),
  'appPackageId?': type('string').describe(
    "The java package for the application under test. The default is determined by examining the application's manifest.",
  ),
  'scenarioLabels?': type('string[]').describe(
    "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
  ),
  'scenarios?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
    ),
}).describe(
  'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
)

export type AndroidTestLoop = typeof AndroidTestLoopSchema.infer

export const ApkSchema = type({
  'location?': FileReferenceSchema.describe(
    'The path to an APK to be installed on the device before the test begins.',
  ),
  'packageName?': type('string').describe(
    "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
  ),
}).describe('An Android package file to install.')

export type Apk = typeof ApkSchema.infer

export const IntentFilterSchema = type({
  'actionNames?': type('string[]').describe('The android:name value of the tag.'),
  'categoryNames?': type('string[]').describe('The android:name value of the tag.'),
  'mimeType?': type('string').describe('The android:mimeType value of the tag.'),
}).describe(
  'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
)

export type IntentFilter = typeof IntentFilterSchema.infer

export const MetadataSchema = type({
  'name?': type('string').describe('The android:name value'),
  'value?': type('string').describe('The android:value value'),
}).describe(
  'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
)

export type Metadata = typeof MetadataSchema.infer

export const UsesFeatureSchema = type({
  'isRequired?': type('boolean').describe('The android:required value'),
  'name?': type('string').describe('The android:name value'),
}).describe(
  'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
)

export type UsesFeature = typeof UsesFeatureSchema.infer

export const ApkManifestSchema = type({
  'applicationLabel?': type('string').describe('User-readable name for the application.'),
  'intentFilters?': type(IntentFilterSchema).array(),
  'maxSdkVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum API level on which the application is designed to run.',
  ),
  'metadata?': type(MetadataSchema).array().describe('Meta-data tags defined in the manifest.'),
  'minSdkVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum API level required for the application to run.',
  ),
  'packageName?': type('string').describe(
    'Full Java-style package name for this application, e.g. "com.example.foo".',
  ),
  'targetSdkVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Specifies the API Level on which the application is designed to run.'),
  'usesFeature?': type(UsesFeatureSchema)
    .array()
    .describe('Feature usage tags defined in the manifest.'),
  'usesPermission?': type('string[]').describe(
    'Permissions declared to be used by the application',
  ),
  'versionCode?': type('string').describe('Version number used internally by the app.'),
  'versionName?': type('string').describe('Version number shown to users.'),
}).describe(
  'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
)

export type ApkManifest = typeof ApkManifestSchema.infer

export const ApkDetailSchema = type({ 'apkManifest?': ApkManifestSchema }).describe(
  'Android application details based on application manifest and apk archive contents.',
)

export type ApkDetail = typeof ApkDetailSchema.infer

export const CancelTestMatrixResponseSchema = type({
  'testState?': type(
    "'TEST_STATE_UNSPECIFIED' | 'VALIDATING' | 'PENDING' | 'RUNNING' | 'FINISHED' | 'ERROR' | 'UNSUPPORTED_ENVIRONMENT' | 'INCOMPATIBLE_ENVIRONMENT' | 'INCOMPATIBLE_ARCHITECTURE' | 'CANCELLED' | 'INVALID'",
  ).describe(
    'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
  ),
}).describe('Response containing the current state of the specified test matrix.')

export type CancelTestMatrixResponse = typeof CancelTestMatrixResponseSchema.infer

export const ClientInfoDetailSchema = type({
  'key?': type('string').describe('Required. The key of detailed client information.'),
  'value?': type('string').describe('Required. The value of detailed client information.'),
}).describe(
  "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
)

export type ClientInfoDetail = typeof ClientInfoDetailSchema.infer

export const ClientInfoSchema = type({
  'clientInfoDetails?': type(ClientInfoDetailSchema)
    .array()
    .describe('The list of detailed information about client.'),
  'name?': type('string').describe('Required. Client name, such as gcloud.'),
}).describe('Information about the client which invoked the test.')

export type ClientInfo = typeof ClientInfoSchema.infer

export const ObbFileSchema = type({
  'obb?': FileReferenceSchema.describe(
    'Required. Opaque Binary Blob (OBB) file(s) to install on the device.',
  ),
  'obbFileName?': type('string').describe(
    'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
  ),
}).describe('An opaque binary blob file to install on the device before the test starts.')

export type ObbFile = typeof ObbFileSchema.infer

export const RegularFileSchema = type({
  'content?': FileReferenceSchema.describe('Required. The source file.'),
  'devicePath?': type('string').describe(
    'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
  ),
}).describe('A file or directory to install on the device before the test starts.')

export type RegularFile = typeof RegularFileSchema.infer

export const DeviceFileSchema = type({
  'obbFile?': ObbFileSchema.describe('A reference to an opaque binary blob file.'),
  'regularFile?': RegularFileSchema.describe('A reference to a regular file.'),
}).describe('A single device file description.')

export type DeviceFile = typeof DeviceFileSchema.infer

export const DeviceIpBlockSchema = type({
  'addedDate?': DateSchema.describe('The date this block was added to Firebase Test Lab'),
  'block?': type('string').describe('An IP address block in CIDR notation eg: 34.68.194.64/29'),
  'form?': type("'DEVICE_FORM_UNSPECIFIED' | 'VIRTUAL' | 'PHYSICAL' | 'EMULATOR'").describe(
    'Whether this block is used by physical or virtual devices',
  ),
}).describe('A single device IP block')

export type DeviceIpBlock = typeof DeviceIpBlockSchema.infer

export const DeviceIpBlockCatalogSchema = type({
  'ipBlocks?': type(DeviceIpBlockSchema)
    .array()
    .describe('The device IP blocks used by Firebase Test Lab'),
}).describe('List of IP blocks used by the Firebase Test Lab')

export type DeviceIpBlockCatalog = typeof DeviceIpBlockCatalogSchema.infer

export const IosDeviceSchema = type({
  'iosModelId?': type('string').describe(
    'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'iosVersionId?': type('string').describe(
    'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'locale?': type('string').describe(
    'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
  'orientation?': type('string').describe(
    'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
  ),
}).describe('A single iOS device.')

export type IosDevice = typeof IosDeviceSchema.infer

export const EnvironmentSchema = type({
  'androidDevice?': AndroidDeviceSchema.describe(
    'An Android device which must be used with an Android test.',
  ),
  'iosDevice?': IosDeviceSchema.describe('An iOS device which must be used with an iOS test.'),
}).describe('The environment in which the test is run.')

export type Environment = typeof EnvironmentSchema.infer

export const IosDeviceListSchema = type({
  'iosDevices?': type(IosDeviceSchema).array().describe('Required. A list of iOS devices.'),
}).describe('A list of iOS device configurations in which the test is to be executed.')

export type IosDeviceList = typeof IosDeviceListSchema.infer

export const EnvironmentMatrixSchema = type({
  'androidDeviceList?': AndroidDeviceListSchema.describe(
    'A list of Android devices; the test will be run only on the specified devices.',
  ),
  'androidMatrix?': AndroidMatrixSchema.describe('A matrix of Android devices.'),
  'iosDeviceList?': IosDeviceListSchema.describe('A list of iOS devices.'),
}).describe('The matrix of environments in which the test is to be executed.')

export type EnvironmentMatrix = typeof EnvironmentMatrixSchema.infer

export const EnvironmentVariableSchema = type({
  'key?': type('string').describe('Key for the environment variable.'),
  'value?': type('string').describe('Value for the environment variable.'),
}).describe('A key-value pair passed as an environment variable to the test.')

export type EnvironmentVariable = typeof EnvironmentVariableSchema.infer

export const GetApkDetailsResponseSchema = type({
  'apkDetail?': ApkDetailSchema.describe('Details of the Android APK.'),
}).describe('Response containing the details of the specified Android application APK.')

export type GetApkDetailsResponse = typeof GetApkDetailsResponseSchema.infer

export const GoogleCloudStorageSchema = type({
  'gcsPath?': type('string').describe(
    'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
  ),
}).describe('A storage location within Google cloud storage (GCS).')

export type GoogleCloudStorage = typeof GoogleCloudStorageSchema.infer

export const PerIosVersionInfoSchema = type({
  'deviceCapacity?': type(
    "'DEVICE_CAPACITY_UNSPECIFIED' | 'DEVICE_CAPACITY_HIGH' | 'DEVICE_CAPACITY_MEDIUM' | 'DEVICE_CAPACITY_LOW' | 'DEVICE_CAPACITY_NONE'",
  ).describe('The number of online devices for an iOS version.'),
  'versionId?': type('string').describe('An iOS version.'),
}).describe('A version-specific information of an iOS model.')

export type PerIosVersionInfo = typeof PerIosVersionInfoSchema.infer

export const IosModelSchema = type({
  'deviceCapabilities?': type('string[]').describe(
    'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
  ),
  'formFactor?': type(
    "'DEVICE_FORM_FACTOR_UNSPECIFIED' | 'PHONE' | 'TABLET' | 'WEARABLE'",
  ).describe('Whether this device is a phone, tablet, wearable, etc.'),
  'id?': type('string').describe(
    'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
  ),
  'name?': type('string').describe(
    'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
  ),
  'perVersionInfo?': type(PerIosVersionInfoSchema)
    .array()
    .describe('Version-specific information of an iOS model.'),
  'screenDensity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen density in DPI.',
  ),
  'screenX?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen size in the horizontal (X) dimension measured in pixels.',
  ),
  'screenY?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Screen size in the vertical (Y) dimension measured in pixels.',
  ),
  'supportedVersionIds?': type('string[]').describe(
    'The set of iOS major software versions this device supports.',
  ),
  'tags?': type('string[]').describe(
    'Tags for this dimension. Examples: "default", "preview", "deprecated".',
  ),
}).describe('A description of an iOS device tests may be run on.')

export type IosModel = typeof IosModelSchema.infer

export const IosRuntimeConfigurationSchema = type({
  'locales?': type(LocaleSchema).array().describe('The set of available locales.'),
  'orientations?': type(OrientationSchema).array().describe('The set of available orientations.'),
}).describe('iOS configuration that can be selected at the time a test is run.')

export type IosRuntimeConfiguration = typeof IosRuntimeConfigurationSchema.infer

export const IosVersionSchema = type({
  'id?': type('string').describe(
    'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
  ),
  'majorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the major iOS version. Examples: "8", "9".',
  ),
  'minorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minor iOS version. Examples: "1", "2".',
  ),
  'supportedXcodeVersionIds?': type('string[]').describe(
    'The available Xcode versions for this version.',
  ),
  'tags?': type('string[]').describe(
    'Tags for this dimension. Examples: "default", "preview", "deprecated".',
  ),
}).describe('An iOS version.')

export type IosVersion = typeof IosVersionSchema.infer

export const XcodeVersionSchema = type({
  'tags?': type('string[]').describe('Tags for this Xcode version. Example: "default".'),
  'version?': type('string').describe('The id for this version. Example: "9.2".'),
}).describe('An Xcode version that an iOS version is compatible with.')

export type XcodeVersion = typeof XcodeVersionSchema.infer

export const IosDeviceCatalogSchema = type({
  'models?': type(IosModelSchema).array().describe('The set of supported iOS device models.'),
  'runtimeConfiguration?': IosRuntimeConfigurationSchema.describe(
    'The set of supported runtime configurations.',
  ),
  'versions?': type(IosVersionSchema)
    .array()
    .describe('The set of supported iOS software versions.'),
  'xcodeVersions?': type(XcodeVersionSchema)
    .array()
    .describe('The set of supported Xcode versions.'),
}).describe('The currently supported iOS devices.')

export type IosDeviceCatalog = typeof IosDeviceCatalogSchema.infer

export const IosDeviceFileSchema = type({
  'bundleId?': type('string').describe(
    'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
  ),
  'content?': FileReferenceSchema.describe('The source file'),
  'devicePath?': type('string').describe(
    "Location of the file on the device, inside the app's sandboxed filesystem",
  ),
}).describe('A file or directory to install on the device before the test starts.')

export type IosDeviceFile = typeof IosDeviceFileSchema.infer

export const IosTestLoopSchema = type({
  'appBundleId?': type('string').describe(
    'Output only. The bundle id for the application under test.',
  ),
  'appIpa?': FileReferenceSchema.describe('Required. The .ipa of the application to test.'),
  'scenarios?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
    ),
}).describe(
  'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
)

export type IosTestLoop = typeof IosTestLoopSchema.infer

export const IosTestSetupSchema = type({
  'additionalIpas?': type(FileReferenceSchema)
    .array()
    .describe('iOS apps to install in addition to those being directly tested.'),
  'networkProfile?': type('string').describe(
    'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
  ),
  'pullDirectories?': type(IosDeviceFileSchema)
    .array()
    .describe(
      "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
    ),
  'pushFiles?': type(IosDeviceFileSchema)
    .array()
    .describe('List of files to push to the device before starting the test.'),
}).describe('A description of how to set up an iOS device prior to running the test.')

export type IosTestSetup = typeof IosTestSetupSchema.infer

export const IosXcTestSchema = type({
  'appBundleId?': type('string').describe(
    'Output only. The bundle id for the application under test.',
  ),
  'testSpecialEntitlements?': type('boolean').describe(
    'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
  ),
  'testsZip?': FileReferenceSchema.describe(
    'Required. The .zip containing the .xctestrun file and the contents of the DerivedData/Build/Products directory. The .xctestrun file in this zip is ignored if the xctestrun field is specified.',
  ),
  'xcodeVersion?': type('string').describe(
    'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
  ),
  'xctestrun?': FileReferenceSchema.describe(
    'An .xctestrun file that will override the .xctestrun file in the tests zip. Because the .xctestrun file contains environment variables along with test methods to run and/or ignore, this can be useful for sharding tests. Default is taken from the tests zip.',
  ),
}).describe(
  'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
)

export type IosXcTest = typeof IosXcTestSchema.infer

export const TrafficRuleSchema = type({
  'bandwidth?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bandwidth in kbits/second.'),
  'burst?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Burst size in kbits.'),
  'delay?': type('string').describe('Packet delay, must be >= 0.'),
  'packetDuplicationRatio?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Packet duplication ratio (0.0 - 1.0).'),
  'packetLossRatio?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Packet loss ratio (0.0 - 1.0).'),
}).describe('Network emulation parameters.')

export type TrafficRule = typeof TrafficRuleSchema.infer

export const NetworkConfigurationSchema = type({
  'downRule?': TrafficRuleSchema.describe('The emulation rule applying to the download traffic.'),
  'id?': type('string').describe('The unique opaque id for this network traffic configuration.'),
  'upRule?': TrafficRuleSchema.describe('The emulation rule applying to the upload traffic.'),
})

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const NetworkConfigurationCatalogSchema = type({
  'configurations?': type(NetworkConfigurationSchema).array(),
})

export type NetworkConfigurationCatalog = typeof NetworkConfigurationCatalogSchema.infer

export const ProvidedSoftwareCatalogSchema = type({
  'androidxOrchestratorVersion?': type('string').describe(
    'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
  ),
  'orchestratorVersion?': type('string').describe(
    'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
  ),
}).describe('The currently provided software environment on the devices under test.')

export type ProvidedSoftwareCatalog = typeof ProvidedSoftwareCatalogSchema.infer

export const ToolResultsExecutionSchema = type({
  'executionId?': type('string').describe('Output only. A tool results execution ID.'),
  'historyId?': type('string').describe('Output only. A tool results history ID.'),
  'projectId?': type('string').describe(
    'Output only. The cloud project that owns the tool results execution.',
  ),
}).describe('Represents a tool results execution resource. This has the results of a TestMatrix.')

export type ToolResultsExecution = typeof ToolResultsExecutionSchema.infer

export const ToolResultsHistorySchema = type({
  'historyId?': type('string').describe('Required. A tool results history ID.'),
  'projectId?': type('string').describe(
    'Required. The cloud project that owns the tool results history.',
  ),
}).describe('Represents a tool results history resource.')

export type ToolResultsHistory = typeof ToolResultsHistorySchema.infer

export const ResultStorageSchema = type({
  'googleCloudStorage?': GoogleCloudStorageSchema.describe('Required.'),
  'resultsUrl?': type('string').describe(
    'Output only. URL to the results in the Firebase Web Console.',
  ),
  'toolResultsExecution?': ToolResultsExecutionSchema.describe(
    'Output only. The tool results execution that results are written to.',
  ),
  'toolResultsHistory?': ToolResultsHistorySchema.describe(
    'The tool results history that contains the tool results execution that results are written to. If not provided, the service will choose an appropriate value.',
  ),
}).describe('Locations where the results of running the test are stored.')

export type ResultStorage = typeof ResultStorageSchema.infer

export const ShardSchema = type({
  'numShards?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The total number of shards.',
  ),
  'shardIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The index of the shard among all the shards.',
  ),
  'testTargetsForShard?': TestTargetsForShardSchema.describe(
    'Output only. Test targets for each shard. Only set for manual sharding.',
  ),
}).describe('Output only. Details about the shard.')

export type Shard = typeof ShardSchema.infer

export const SystraceSetupSchema = type({
  'durationSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
  ),
})

export type SystraceSetup = typeof SystraceSetupSchema.infer

export const TestDetailsSchema = type({
  'errorMessage?': type('string').describe(
    'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
  ),
  'progressMessages?': type('string[]').describe(
    'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
  ),
}).describe('Additional details about the progress of the running test.')

export type TestDetails = typeof TestDetailsSchema.infer

export const TestEnvironmentCatalogSchema = type({
  'androidDeviceCatalog?': AndroidDeviceCatalogSchema.describe('Supported Android devices.'),
  'deviceIpBlockCatalog?': DeviceIpBlockCatalogSchema.describe(
    'The IP blocks used by devices in the test environment.',
  ),
  'iosDeviceCatalog?': IosDeviceCatalogSchema.describe('Supported iOS devices.'),
  'networkConfigurationCatalog?': NetworkConfigurationCatalogSchema.describe(
    'Supported network configurations.',
  ),
  'softwareCatalog?': ProvidedSoftwareCatalogSchema.describe(
    'The software test environment provided by TestExecutionService.',
  ),
}).describe('A description of a test environment.')

export type TestEnvironmentCatalog = typeof TestEnvironmentCatalogSchema.infer

export const TestSetupSchema = type({
  'account?': AccountSchema.describe(
    'The device will be logged in on this account for the duration of the test.',
  ),
  'additionalApks?': type(ApkSchema)
    .array()
    .describe(
      'APKs to install in addition to those being directly tested. Currently capped at 100.',
    ),
  'directoriesToPull?': type('string[]').describe(
    'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
  ),
  'dontAutograntPermissions?': type('boolean').describe(
    'Whether to prevent all runtime permissions to be granted at app install',
  ),
  'environmentVariables?': type(EnvironmentVariableSchema)
    .array()
    .describe(
      'Environment variables to set for the test (only applicable for instrumentation tests).',
    ),
  'filesToPush?': type(DeviceFileSchema)
    .array()
    .describe('List of files to push to the device before starting the test.'),
  'networkProfile?': type('string').describe(
    'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
  ),
  'systrace?': SystraceSetupSchema.describe(
    'Systrace configuration for the run. Deprecated: Systrace used Python 2 which was sunsetted on 2020-01-01. Systrace is no longer supported in the Cloud Testing API, and no Systrace file will be provided in the results.',
  ),
}).describe('A description of how to set up the Android device prior to running the test.')

export type TestSetup = typeof TestSetupSchema.infer

export const TestSpecificationSchema = type({
  'androidInstrumentationTest?': AndroidInstrumentationTestSchema.describe(
    'An Android instrumentation test.',
  ),
  'androidRoboTest?': AndroidRoboTestSchema.describe('An Android robo test.'),
  'androidTestLoop?': AndroidTestLoopSchema.describe('An Android Application with a Test Loop.'),
  'disablePerformanceMetrics?': type('boolean').describe(
    'Disables performance metrics recording. May reduce test latency.',
  ),
  'disableVideoRecording?': type('boolean').describe(
    'Disables video recording. May reduce test latency.',
  ),
  'iosTestLoop?': IosTestLoopSchema.describe('An iOS application with a test loop.'),
  'iosTestSetup?': IosTestSetupSchema.describe('Test setup requirements for iOS.'),
  'iosXcTest?': IosXcTestSchema.describe('An iOS XCTest, via an .xctestrun file.'),
  'testSetup?': TestSetupSchema.describe(
    'Test setup requirements for Android e.g. files to install, bootstrap scripts.',
  ),
  'testTimeout?': type('string').describe(
    'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
  ),
}).describe('A description of how to run the test.')

export type TestSpecification = typeof TestSpecificationSchema.infer

export const ToolResultsStepSchema = type({
  'executionId?': type('string').describe('Output only. A tool results execution ID.'),
  'historyId?': type('string').describe('Output only. A tool results history ID.'),
  'projectId?': type('string').describe(
    'Output only. The cloud project that owns the tool results step.',
  ),
  'stepId?': type('string').describe('Output only. A tool results step ID.'),
}).describe('Represents a tool results step resource. This has the results of a TestExecution.')

export type ToolResultsStep = typeof ToolResultsStepSchema.infer

export const TestExecutionSchema = type({
  'environment?': EnvironmentSchema.describe(
    'Output only. How the host machine(s) are configured.',
  ),
  'id?': type('string').describe('Output only. Unique id set by the service.'),
  'matrixId?': type('string').describe('Output only. Id of the containing TestMatrix.'),
  'projectId?': type('string').describe(
    'Output only. The cloud project that owns the test execution.',
  ),
  'shard?': ShardSchema.describe('Output only. Details about the shard.'),
  'state?': type(
    "'TEST_STATE_UNSPECIFIED' | 'VALIDATING' | 'PENDING' | 'RUNNING' | 'FINISHED' | 'ERROR' | 'UNSUPPORTED_ENVIRONMENT' | 'INCOMPATIBLE_ENVIRONMENT' | 'INCOMPATIBLE_ARCHITECTURE' | 'CANCELLED' | 'INVALID'",
  ).describe('Output only. Indicates the current progress of the test execution (e.g., FINISHED).'),
  'testDetails?': TestDetailsSchema.describe(
    'Output only. Additional details about the running test.',
  ),
  'testSpecification?': TestSpecificationSchema.describe('Output only. How to run the test.'),
  'timestamp?': type('string').describe(
    'Output only. The time this test execution was initially created.',
  ),
  'toolResultsStep?': ToolResultsStepSchema.describe(
    'Output only. Where the results for this execution are written.',
  ),
}).describe('A single test executed in a single environment.')

export type TestExecution = typeof TestExecutionSchema.infer

export const TestMatrixSchema = type({
  'clientInfo?': ClientInfoSchema.describe('Information about the client which invoked the test.'),
  'environmentMatrix?': EnvironmentMatrixSchema.describe(
    'Required. The devices the tests are being executed on.',
  ),
  'failFast?': type('boolean').describe(
    'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
  ),
  'flakyTestAttempts?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
  ),
  'invalidMatrixDetails?': type
    .enumerated(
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
    )
    .describe(
      'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
    ),
  'outcomeSummary?': type(
    "'OUTCOME_SUMMARY_UNSPECIFIED' | 'SUCCESS' | 'FAILURE' | 'INCONCLUSIVE' | 'SKIPPED'",
  ).describe(
    'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
  ),
  'projectId?': type('string').describe('The cloud project that owns the test matrix.'),
  'resultStorage?': ResultStorageSchema.describe(
    'Required. Where the results for the matrix are written.',
  ),
  'state?': type(
    "'TEST_STATE_UNSPECIFIED' | 'VALIDATING' | 'PENDING' | 'RUNNING' | 'FINISHED' | 'ERROR' | 'UNSUPPORTED_ENVIRONMENT' | 'INCOMPATIBLE_ENVIRONMENT' | 'INCOMPATIBLE_ARCHITECTURE' | 'CANCELLED' | 'INVALID'",
  ).describe('Output only. Indicates the current progress of the test matrix.'),
  'testExecutions?': type(TestExecutionSchema)
    .array()
    .describe('Output only. The list of test executions that the service creates for this matrix.'),
  'testMatrixId?': type('string').describe('Output only. Unique id set by the service.'),
  'testSpecification?': TestSpecificationSchema.describe('Required. How to run the test.'),
  'timestamp?': type('string').describe(
    'Output only. The time this test matrix was initially created.',
  ),
}).describe(
  'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
)

export type TestMatrix = typeof TestMatrixSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postV1ApplicationDetailServiceGetApkDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FileReferenceSchema['~standard'] },
  response: { '~standard': GetApkDetailsResponseSchema['~standard'] },
})

export const postV1ProjectsProjectIdTestMatricesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestMatrixSchema['~standard'] },
  response: { '~standard': TestMatrixSchema['~standard'] },
})

export const getV1ProjectsProjectIdTestMatricesTestMatrixIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', testMatrixId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TestMatrixSchema['~standard'] },
})

export const postV1ProjectsProjectIdTestMatricesTestMatrixIdCancelHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', testMatrixId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelTestMatrixResponseSchema['~standard'] },
})

export const getV1TestEnvironmentCatalogEnvironmentTypeHandler = defineHandler({
  param: {
    '~standard': type({
      environmentType:
        "'ENVIRONMENT_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'NETWORK_CONFIGURATION' | 'PROVIDED_SOFTWARE' | 'DEVICE_IP_BLOCKS'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'projectId?': 'string',
    })['~standard'],
  },
  response: { '~standard': TestEnvironmentCatalogSchema['~standard'] },
})
