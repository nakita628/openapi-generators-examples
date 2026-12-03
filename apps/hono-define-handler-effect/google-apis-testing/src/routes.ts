import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleAutoSchema = Schema.Struct({}).annotate({
  description:
    'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
})

export type GoogleAuto = Schema.Schema.Type<typeof GoogleAutoSchema>

export const AccountSchema = Schema.Struct({
  googleAuto: Schema.optionalKey(
    GoogleAutoSchema.annotate({ description: 'An automatic google login account.' }),
  ),
}).annotate({ description: 'Identifies an account and how to log into it.' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AndroidDeviceSchema = Schema.Struct({
  androidModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  androidVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
}).annotate({ description: 'A single Android device.' })

export type AndroidDevice = Schema.Schema.Type<typeof AndroidDeviceSchema>

export const PerAndroidVersionInfoSchema = Schema.Struct({
  deviceCapacity: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_CAPACITY_UNSPECIFIED',
      'DEVICE_CAPACITY_HIGH',
      'DEVICE_CAPACITY_MEDIUM',
      'DEVICE_CAPACITY_LOW',
      'DEVICE_CAPACITY_NONE',
    ]).annotate({ description: 'The number of online devices for an Android version.' }),
  ),
  versionId: Schema.optionalKey(Schema.String.annotate({ description: 'An Android version.' })),
}).annotate({ description: 'A version-specific information of an Android model.' })

export type PerAndroidVersionInfo = Schema.Schema.Type<typeof PerAndroidVersionInfoSchema>

export const AndroidModelSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company that this device is branded with. Example: "Google", "Samsung".',
    }),
  ),
  codename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
    }),
  ),
  form: Schema.optionalKey(
    Schema.Literals(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR']).annotate({
      description: 'Whether this device is virtual or physical.',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.Literals(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE']).annotate({
      description: 'Whether this device is a phone, tablet, wearable, etc.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
    }),
  ),
  lowFpsVideoRecording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
    }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The manufacturer of this device.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
    }),
  ),
  perVersionInfo: Schema.optionalKey(
    Schema.Array(PerAndroidVersionInfoSchema).annotate({
      description: 'Version-specific information of an Android model.',
    }),
  ),
  screenDensity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Screen density in DPI. This corresponds to ro.sf.lcd_density',
    }),
  ),
  screenX: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Screen size in the horizontal (X) dimension measured in pixels.',
    }),
  ),
  screenY: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Screen size in the vertical (Y) dimension measured in pixels.',
    }),
  ),
  supportedAbis: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
    }),
  ),
  supportedVersionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of Android versions this device supports.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of a thumbnail image (photo) of the device.' }),
  ),
}).annotate({ description: 'A description of an Android device tests may be run on.' })

export type AndroidModel = Schema.Schema.Type<typeof AndroidModelSchema>

export const LocaleSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id for this locale. Example: "en_US".' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-friendly name for this language/locale. Example: "English".',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Example: "default".',
    }),
  ),
}).annotate({ description: 'A location/region designation for language.' })

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const OrientationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id for this orientation. Example: "portrait".' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-friendly name for this orientation. Example: "portrait".',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Example: "default".',
    }),
  ),
}).annotate({ description: 'Screen orientation of the device.' })

export type Orientation = Schema.Schema.Type<typeof OrientationSchema>

export const AndroidRuntimeConfigurationSchema = Schema.Struct({
  locales: Schema.optionalKey(
    Schema.Array(LocaleSchema).annotate({ description: 'The set of available locales.' }),
  ),
  orientations: Schema.optionalKey(
    Schema.Array(OrientationSchema).annotate({ description: 'The set of available orientations.' }),
  ),
}).annotate({
  description: 'Android configuration that can be selected at the time a test is run.',
})

export type AndroidRuntimeConfiguration = Schema.Schema.Type<
  typeof AndroidRuntimeConfigurationSchema
>

export const DistributionSchema = Schema.Struct({
  marketShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. The estimated fraction (0-1) of the total market with this configuration.',
    }),
  ),
  measurementTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this distribution was measured.',
    }),
  ),
}).annotate({
  description:
    'Data about the relative number of devices running a given configuration of the Android platform.',
})

export type Distribution = Schema.Schema.Type<typeof DistributionSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const AndroidVersionSchema = Schema.Struct({
  apiLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The API level for this Android version. Examples: 18, 19.',
    }),
  ),
  codeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code name for this Android version. Examples: "JellyBean", "KitKat".',
    }),
  ),
  distribution: Schema.optionalKey(
    DistributionSchema.annotate({ description: 'Market share for this version.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
    }),
  ),
  releaseDate: Schema.optionalKey(
    DateSchema.annotate({
      description: 'The date this Android version became available in the market.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
    }),
  ),
  versionString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
    }),
  ),
}).annotate({ description: 'A version of the Android OS.' })

export type AndroidVersion = Schema.Schema.Type<typeof AndroidVersionSchema>

export const AndroidDeviceCatalogSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(AndroidModelSchema).annotate({
      description: 'The set of supported Android device models.',
    }),
  ),
  runtimeConfiguration: Schema.optionalKey(
    AndroidRuntimeConfigurationSchema.annotate({
      description: 'The set of supported runtime configurations.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(AndroidVersionSchema).annotate({
      description: 'The set of supported Android OS versions.',
    }),
  ),
}).annotate({ description: 'The currently supported Android devices.' })

export type AndroidDeviceCatalog = Schema.Schema.Type<typeof AndroidDeviceCatalogSchema>

export const AndroidDeviceListSchema = Schema.Struct({
  androidDevices: Schema.optionalKey(
    Schema.Array(AndroidDeviceSchema).annotate({
      description: 'Required. A list of Android devices.',
    }),
  ),
}).annotate({
  description: 'A list of Android device configurations in which the test is to be executed.',
})

export type AndroidDeviceList = Schema.Schema.Type<typeof AndroidDeviceListSchema>

export const FileReferenceSchema = Schema.Struct({
  gcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
    }),
  ),
}).annotate({ description: 'A reference to a file, used for user inputs.' })

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const AppBundleSchema = Schema.Struct({
  bundleLocation: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description: '.aab file representing the app bundle under test.',
    }),
  ),
}).annotate({
  description:
    'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
})

export type AppBundle = Schema.Schema.Type<typeof AppBundleSchema>

export const TestTargetsForShardSchema = Schema.Struct({
  testTargets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
    }),
  ),
}).annotate({ description: 'Test targets for a shard.' })

export type TestTargetsForShard = Schema.Schema.Type<typeof TestTargetsForShardSchema>

export const ManualShardingSchema = Schema.Struct({
  testTargetsForShard: Schema.optionalKey(
    Schema.Array(TestTargetsForShardSchema).annotate({
      description:
        'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
    }),
  ),
}).annotate({
  description:
    'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
})

export type ManualSharding = Schema.Schema.Type<typeof ManualShardingSchema>

export const UniformShardingSchema = Schema.Struct({
  numShards: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
    }),
  ),
}).annotate({
  description:
    'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
})

export type UniformSharding = Schema.Schema.Type<typeof UniformShardingSchema>

export const ShardingOptionSchema = Schema.Struct({
  manualSharding: Schema.optionalKey(
    ManualShardingSchema.annotate({
      description:
        'Shards test cases into the specified groups of packages, classes, and/or methods.',
    }),
  ),
  uniformSharding: Schema.optionalKey(
    UniformShardingSchema.annotate({
      description: 'Uniformly shards test cases given a total number of shards.',
    }),
  ),
}).annotate({ description: 'Options for enabling sharding.' })

export type ShardingOption = Schema.Schema.Type<typeof ShardingOptionSchema>

export const AndroidInstrumentationTestSchema = Schema.Struct({
  appApk: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'The APK for the application under test.' }),
  ),
  appBundle: Schema.optionalKey(
    AppBundleSchema.annotate({
      description: 'A multi-apk app bundle for the application under test.',
    }),
  ),
  appPackageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The java package for the application under test. The default value is determined by examining the application's manifest.",
    }),
  ),
  orchestratorOption: Schema.optionalKey(
    Schema.Literals([
      'ORCHESTRATOR_OPTION_UNSPECIFIED',
      'USE_ORCHESTRATOR',
      'DO_NOT_USE_ORCHESTRATOR',
    ]).annotate({
      description:
        'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
    }),
  ),
  shardingOption: Schema.optionalKey(
    ShardingOptionSchema.annotate({
      description: 'The option to run tests in multiple shards in parallel.',
    }),
  ),
  testApk: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description: 'Required. The APK containing the test code to be executed.',
    }),
  ),
  testPackageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
    }),
  ),
  testRunnerClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
    }),
  ),
  testTargets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
    }),
  ),
}).annotate({
  description:
    'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
})

export type AndroidInstrumentationTest = Schema.Schema.Type<typeof AndroidInstrumentationTestSchema>

export const AndroidMatrixSchema = Schema.Struct({
  androidModelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  androidVersionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  locales: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  orientations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
}).annotate({
  description:
    'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
})

export type AndroidMatrix = Schema.Schema.Type<typeof AndroidMatrixSchema>

export const RoboDirectiveSchema = Schema.Struct({
  actionType: Schema.optionalKey(
    Schema.Literals(['ACTION_TYPE_UNSPECIFIED', 'SINGLE_CLICK', 'ENTER_TEXT', 'IGNORE']).annotate({
      description:
        'Required. The type of action that Robo should perform on the specified element.',
    }),
  ),
  inputText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
    }),
  ),
}).annotate({
  description:
    'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
})

export type RoboDirective = Schema.Schema.Type<typeof RoboDirectiveSchema>

export const LauncherActivityIntentSchema = Schema.Struct({}).annotate({
  description: 'Specifies an intent that starts the main launcher activity.',
})

export type LauncherActivityIntent = Schema.Schema.Type<typeof LauncherActivityIntentSchema>

export const StartActivityIntentSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action name. Required for START_ACTIVITY.' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Intent categories to set on the intent.',
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI for the action.' })),
}).annotate({ description: 'A starting intent specified by an action, uri, and categories.' })

export type StartActivityIntent = Schema.Schema.Type<typeof StartActivityIntentSchema>

export const RoboStartingIntentSchema = Schema.Struct({
  launcherActivity: Schema.optionalKey(
    LauncherActivityIntentSchema.annotate({
      description: 'An intent that starts the main launcher activity.',
    }),
  ),
  startActivity: Schema.optionalKey(
    StartActivityIntentSchema.annotate({
      description: 'An intent that starts an activity with specific details.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timeout in seconds for each intent.' }),
  ),
}).annotate({ description: 'Message for specifying the start activities to crawl.' })

export type RoboStartingIntent = Schema.Schema.Type<typeof RoboStartingIntentSchema>

export const AndroidRoboTestSchema = Schema.Struct({
  appApk: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'The APK for the application under test.' }),
  ),
  appBundle: Schema.optionalKey(
    AppBundleSchema.annotate({
      description: 'A multi-apk app bundle for the application under test.',
    }),
  ),
  appInitialActivity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The initial activity that should be used to start the app.',
    }),
  ),
  appPackageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The java package for the application under test. The default value is determined by examining the application's manifest.",
    }),
  ),
  maxDepth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
    }),
  ),
  maxSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The max number of steps Robo can execute. Default is no limit.',
    }),
  ),
  roboDirectives: Schema.optionalKey(
    Schema.Array(RoboDirectiveSchema).annotate({
      description:
        'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
    }),
  ),
  roboMode: Schema.optionalKey(
    Schema.Literals(['ROBO_MODE_UNSPECIFIED', 'ROBO_VERSION_1', 'ROBO_VERSION_2']).annotate({
      description:
        'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
    }),
  ),
  roboScript: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description:
        'A JSON file with a sequence of actions Robo should perform as a prologue for the crawl.',
    }),
  ),
  startingIntents: Schema.optionalKey(
    Schema.Array(RoboStartingIntentSchema).annotate({
      description:
        'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
    }),
  ),
}).annotate({
  description:
    'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
})

export type AndroidRoboTest = Schema.Schema.Type<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = Schema.Struct({
  appApk: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'The APK for the application under test.' }),
  ),
  appBundle: Schema.optionalKey(
    AppBundleSchema.annotate({
      description: 'A multi-apk app bundle for the application under test.',
    }),
  ),
  appPackageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The java package for the application under test. The default is determined by examining the application's manifest.",
    }),
  ),
  scenarioLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
    }),
  ),
  scenarios: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
    }),
  ),
}).annotate({
  description:
    'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
})

export type AndroidTestLoop = Schema.Schema.Type<typeof AndroidTestLoopSchema>

export const ApkSchema = Schema.Struct({
  location: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description: 'The path to an APK to be installed on the device before the test begins.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
    }),
  ),
}).annotate({ description: 'An Android package file to install.' })

export type Apk = Schema.Schema.Type<typeof ApkSchema>

export const IntentFilterSchema = Schema.Struct({
  actionNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The android:name value of the tag.' }),
  ),
  categoryNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The android:name value of the tag.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The android:mimeType value of the tag.' }),
  ),
}).annotate({
  description:
    'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
})

export type IntentFilter = Schema.Schema.Type<typeof IntentFilterSchema>

export const MetadataSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The android:name value' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The android:value value' })),
}).annotate({
  description:
    'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const UsesFeatureSchema = Schema.Struct({
  isRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The android:required value' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The android:name value' })),
}).annotate({
  description:
    'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
})

export type UsesFeature = Schema.Schema.Type<typeof UsesFeatureSchema>

export const ApkManifestSchema = Schema.Struct({
  applicationLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-readable name for the application.' }),
  ),
  intentFilters: Schema.optionalKey(Schema.Array(IntentFilterSchema)),
  maxSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum API level on which the application is designed to run.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description: 'Meta-data tags defined in the manifest.',
    }),
  ),
  minSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum API level required for the application to run.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full Java-style package name for this application, e.g. "com.example.foo".',
    }),
  ),
  targetSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Specifies the API Level on which the application is designed to run.',
    }),
  ),
  usesFeature: Schema.optionalKey(
    Schema.Array(UsesFeatureSchema).annotate({
      description: 'Feature usage tags defined in the manifest.',
    }),
  ),
  usesPermission: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Permissions declared to be used by the application',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version number used internally by the app.' }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version number shown to users.' }),
  ),
}).annotate({
  description:
    'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
})

export type ApkManifest = Schema.Schema.Type<typeof ApkManifestSchema>

export const ApkDetailSchema = Schema.Struct({
  apkManifest: Schema.optionalKey(ApkManifestSchema),
}).annotate({
  description:
    'Android application details based on application manifest and apk archive contents.',
})

export type ApkDetail = Schema.Schema.Type<typeof ApkDetailSchema>

export const CancelTestMatrixResponseSchema = Schema.Struct({
  testState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
    }),
  ),
}).annotate({ description: 'Response containing the current state of the specified test matrix.' })

export type CancelTestMatrixResponse = Schema.Schema.Type<typeof CancelTestMatrixResponseSchema>

export const ClientInfoDetailSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The key of detailed client information.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The value of detailed client information.' }),
  ),
}).annotate({
  description:
    "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
})

export type ClientInfoDetail = Schema.Schema.Type<typeof ClientInfoDetailSchema>

export const ClientInfoSchema = Schema.Struct({
  clientInfoDetails: Schema.optionalKey(
    Schema.Array(ClientInfoDetailSchema).annotate({
      description: 'The list of detailed information about client.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Client name, such as gcloud.' }),
  ),
}).annotate({ description: 'Information about the client which invoked the test.' })

export type ClientInfo = Schema.Schema.Type<typeof ClientInfoSchema>

export const ObbFileSchema = Schema.Struct({
  obb: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description: 'Required. Opaque Binary Blob (OBB) file(s) to install on the device.',
    }),
  ),
  obbFileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
    }),
  ),
}).annotate({
  description: 'An opaque binary blob file to install on the device before the test starts.',
})

export type ObbFile = Schema.Schema.Type<typeof ObbFileSchema>

export const RegularFileSchema = Schema.Struct({
  content: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'Required. The source file.' }),
  ),
  devicePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
    }),
  ),
}).annotate({ description: 'A file or directory to install on the device before the test starts.' })

export type RegularFile = Schema.Schema.Type<typeof RegularFileSchema>

export const DeviceFileSchema = Schema.Struct({
  obbFile: Schema.optionalKey(
    ObbFileSchema.annotate({ description: 'A reference to an opaque binary blob file.' }),
  ),
  regularFile: Schema.optionalKey(
    RegularFileSchema.annotate({ description: 'A reference to a regular file.' }),
  ),
}).annotate({ description: 'A single device file description.' })

export type DeviceFile = Schema.Schema.Type<typeof DeviceFileSchema>

export const DeviceIpBlockSchema = Schema.Struct({
  addedDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The date this block was added to Firebase Test Lab' }),
  ),
  block: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An IP address block in CIDR notation eg: 34.68.194.64/29',
    }),
  ),
  form: Schema.optionalKey(
    Schema.Literals(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR']).annotate({
      description: 'Whether this block is used by physical or virtual devices',
    }),
  ),
}).annotate({ description: 'A single device IP block' })

export type DeviceIpBlock = Schema.Schema.Type<typeof DeviceIpBlockSchema>

export const DeviceIpBlockCatalogSchema = Schema.Struct({
  ipBlocks: Schema.optionalKey(
    Schema.Array(DeviceIpBlockSchema).annotate({
      description: 'The device IP blocks used by Firebase Test Lab',
    }),
  ),
}).annotate({ description: 'List of IP blocks used by the Firebase Test Lab' })

export type DeviceIpBlockCatalog = Schema.Schema.Type<typeof DeviceIpBlockCatalogSchema>

export const IosDeviceSchema = Schema.Struct({
  iosModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  iosVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
    }),
  ),
}).annotate({ description: 'A single iOS device.' })

export type IosDevice = Schema.Schema.Type<typeof IosDeviceSchema>

export const EnvironmentSchema = Schema.Struct({
  androidDevice: Schema.optionalKey(
    AndroidDeviceSchema.annotate({
      description: 'An Android device which must be used with an Android test.',
    }),
  ),
  iosDevice: Schema.optionalKey(
    IosDeviceSchema.annotate({ description: 'An iOS device which must be used with an iOS test.' }),
  ),
}).annotate({ description: 'The environment in which the test is run.' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const IosDeviceListSchema = Schema.Struct({
  iosDevices: Schema.optionalKey(
    Schema.Array(IosDeviceSchema).annotate({ description: 'Required. A list of iOS devices.' }),
  ),
}).annotate({
  description: 'A list of iOS device configurations in which the test is to be executed.',
})

export type IosDeviceList = Schema.Schema.Type<typeof IosDeviceListSchema>

export const EnvironmentMatrixSchema = Schema.Struct({
  androidDeviceList: Schema.optionalKey(
    AndroidDeviceListSchema.annotate({
      description: 'A list of Android devices; the test will be run only on the specified devices.',
    }),
  ),
  androidMatrix: Schema.optionalKey(
    AndroidMatrixSchema.annotate({ description: 'A matrix of Android devices.' }),
  ),
  iosDeviceList: Schema.optionalKey(
    IosDeviceListSchema.annotate({ description: 'A list of iOS devices.' }),
  ),
}).annotate({ description: 'The matrix of environments in which the test is to be executed.' })

export type EnvironmentMatrix = Schema.Schema.Type<typeof EnvironmentMatrixSchema>

export const EnvironmentVariableSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key for the environment variable.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for the environment variable.' }),
  ),
}).annotate({ description: 'A key-value pair passed as an environment variable to the test.' })

export type EnvironmentVariable = Schema.Schema.Type<typeof EnvironmentVariableSchema>

export const GetApkDetailsResponseSchema = Schema.Struct({
  apkDetail: Schema.optionalKey(
    ApkDetailSchema.annotate({ description: 'Details of the Android APK.' }),
  ),
}).annotate({
  description: 'Response containing the details of the specified Android application APK.',
})

export type GetApkDetailsResponse = Schema.Schema.Type<typeof GetApkDetailsResponseSchema>

export const GoogleCloudStorageSchema = Schema.Struct({
  gcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
    }),
  ),
}).annotate({ description: 'A storage location within Google cloud storage (GCS).' })

export type GoogleCloudStorage = Schema.Schema.Type<typeof GoogleCloudStorageSchema>

export const PerIosVersionInfoSchema = Schema.Struct({
  deviceCapacity: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_CAPACITY_UNSPECIFIED',
      'DEVICE_CAPACITY_HIGH',
      'DEVICE_CAPACITY_MEDIUM',
      'DEVICE_CAPACITY_LOW',
      'DEVICE_CAPACITY_NONE',
    ]).annotate({ description: 'The number of online devices for an iOS version.' }),
  ),
  versionId: Schema.optionalKey(Schema.String.annotate({ description: 'An iOS version.' })),
}).annotate({ description: 'A version-specific information of an iOS model.' })

export type PerIosVersionInfo = Schema.Schema.Type<typeof PerIosVersionInfoSchema>

export const IosModelSchema = Schema.Struct({
  deviceCapabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.Literals(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE']).annotate({
      description: 'Whether this device is a phone, tablet, wearable, etc.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
    }),
  ),
  perVersionInfo: Schema.optionalKey(
    Schema.Array(PerIosVersionInfoSchema).annotate({
      description: 'Version-specific information of an iOS model.',
    }),
  ),
  screenDensity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Screen density in DPI.' }),
  ),
  screenX: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Screen size in the horizontal (X) dimension measured in pixels.',
    }),
  ),
  screenY: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Screen size in the vertical (Y) dimension measured in pixels.',
    }),
  ),
  supportedVersionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of iOS major software versions this device supports.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
    }),
  ),
}).annotate({ description: 'A description of an iOS device tests may be run on.' })

export type IosModel = Schema.Schema.Type<typeof IosModelSchema>

export const IosRuntimeConfigurationSchema = Schema.Struct({
  locales: Schema.optionalKey(
    Schema.Array(LocaleSchema).annotate({ description: 'The set of available locales.' }),
  ),
  orientations: Schema.optionalKey(
    Schema.Array(OrientationSchema).annotate({ description: 'The set of available orientations.' }),
  ),
}).annotate({ description: 'iOS configuration that can be selected at the time a test is run.' })

export type IosRuntimeConfiguration = Schema.Schema.Type<typeof IosRuntimeConfigurationSchema>

export const IosVersionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
    }),
  ),
  majorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the major iOS version. Examples: "8", "9".',
    }),
  ),
  minorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minor iOS version. Examples: "1", "2".',
    }),
  ),
  supportedXcodeVersionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The available Xcode versions for this version.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
    }),
  ),
}).annotate({ description: 'An iOS version.' })

export type IosVersion = Schema.Schema.Type<typeof IosVersionSchema>

export const XcodeVersionSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for this Xcode version. Example: "default".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id for this version. Example: "9.2".' }),
  ),
}).annotate({ description: 'An Xcode version that an iOS version is compatible with.' })

export type XcodeVersion = Schema.Schema.Type<typeof XcodeVersionSchema>

export const IosDeviceCatalogSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(IosModelSchema).annotate({
      description: 'The set of supported iOS device models.',
    }),
  ),
  runtimeConfiguration: Schema.optionalKey(
    IosRuntimeConfigurationSchema.annotate({
      description: 'The set of supported runtime configurations.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(IosVersionSchema).annotate({
      description: 'The set of supported iOS software versions.',
    }),
  ),
  xcodeVersions: Schema.optionalKey(
    Schema.Array(XcodeVersionSchema).annotate({
      description: 'The set of supported Xcode versions.',
    }),
  ),
}).annotate({ description: 'The currently supported iOS devices.' })

export type IosDeviceCatalog = Schema.Schema.Type<typeof IosDeviceCatalogSchema>

export const IosDeviceFileSchema = Schema.Struct({
  bundleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
    }),
  ),
  content: Schema.optionalKey(FileReferenceSchema.annotate({ description: 'The source file' })),
  devicePath: Schema.optionalKey(
    Schema.String.annotate({
      description: "Location of the file on the device, inside the app's sandboxed filesystem",
    }),
  ),
}).annotate({ description: 'A file or directory to install on the device before the test starts.' })

export type IosDeviceFile = Schema.Schema.Type<typeof IosDeviceFileSchema>

export const IosTestLoopSchema = Schema.Struct({
  appBundleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The bundle id for the application under test.',
    }),
  ),
  appIpa: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'Required. The .ipa of the application to test.' }),
  ),
  scenarios: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
    }),
  ),
}).annotate({
  description:
    'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
})

export type IosTestLoop = Schema.Schema.Type<typeof IosTestLoopSchema>

export const IosTestSetupSchema = Schema.Struct({
  additionalIpas: Schema.optionalKey(
    Schema.Array(FileReferenceSchema).annotate({
      description: 'iOS apps to install in addition to those being directly tested.',
    }),
  ),
  networkProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
    }),
  ),
  pullDirectories: Schema.optionalKey(
    Schema.Array(IosDeviceFileSchema).annotate({
      description:
        "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
    }),
  ),
  pushFiles: Schema.optionalKey(
    Schema.Array(IosDeviceFileSchema).annotate({
      description: 'List of files to push to the device before starting the test.',
    }),
  ),
}).annotate({
  description: 'A description of how to set up an iOS device prior to running the test.',
})

export type IosTestSetup = Schema.Schema.Type<typeof IosTestSetupSchema>

export const IosXcTestSchema = Schema.Struct({
  appBundleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The bundle id for the application under test.',
    }),
  ),
  testSpecialEntitlements: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
    }),
  ),
  testsZip: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description:
        'Required. The .zip containing the .xctestrun file and the contents of the DerivedData/Build/Products directory. The .xctestrun file in this zip is ignored if the xctestrun field is specified.',
    }),
  ),
  xcodeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
    }),
  ),
  xctestrun: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description:
        'An .xctestrun file that will override the .xctestrun file in the tests zip. Because the .xctestrun file contains environment variables along with test methods to run and/or ignore, this can be useful for sharding tests. Default is taken from the tests zip.',
    }),
  ),
}).annotate({
  description:
    'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
})

export type IosXcTest = Schema.Schema.Type<typeof IosXcTestSchema>

export const TrafficRuleSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bandwidth in kbits/second.' }),
  ),
  burst: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Burst size in kbits.' }),
  ),
  delay: Schema.optionalKey(Schema.String.annotate({ description: 'Packet delay, must be >= 0.' })),
  packetDuplicationRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Packet duplication ratio (0.0 - 1.0).' }),
  ),
  packetLossRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Packet loss ratio (0.0 - 1.0).' }),
  ),
}).annotate({ description: 'Network emulation parameters.' })

export type TrafficRule = Schema.Schema.Type<typeof TrafficRuleSchema>

export const NetworkConfigurationSchema = Schema.Struct({
  downRule: Schema.optionalKey(
    TrafficRuleSchema.annotate({
      description: 'The emulation rule applying to the download traffic.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique opaque id for this network traffic configuration.',
    }),
  ),
  upRule: Schema.optionalKey(
    TrafficRuleSchema.annotate({
      description: 'The emulation rule applying to the upload traffic.',
    }),
  ),
})

export type NetworkConfiguration = Schema.Schema.Type<typeof NetworkConfigurationSchema>

export const NetworkConfigurationCatalogSchema = Schema.Struct({
  configurations: Schema.optionalKey(Schema.Array(NetworkConfigurationSchema)),
})

export type NetworkConfigurationCatalog = Schema.Schema.Type<
  typeof NetworkConfigurationCatalogSchema
>

export const ProvidedSoftwareCatalogSchema = Schema.Struct({
  androidxOrchestratorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
    }),
  ),
  orchestratorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
    }),
  ),
}).annotate({
  description: 'The currently provided software environment on the devices under test.',
})

export type ProvidedSoftwareCatalog = Schema.Schema.Type<typeof ProvidedSoftwareCatalogSchema>

export const ToolResultsExecutionSchema = Schema.Struct({
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A tool results execution ID.' }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A tool results history ID.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The cloud project that owns the tool results execution.',
    }),
  ),
}).annotate({
  description:
    'Represents a tool results execution resource. This has the results of a TestMatrix.',
})

export type ToolResultsExecution = Schema.Schema.Type<typeof ToolResultsExecutionSchema>

export const ToolResultsHistorySchema = Schema.Struct({
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A tool results history ID.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The cloud project that owns the tool results history.',
    }),
  ),
}).annotate({ description: 'Represents a tool results history resource.' })

export type ToolResultsHistory = Schema.Schema.Type<typeof ToolResultsHistorySchema>

export const ResultStorageSchema = Schema.Struct({
  googleCloudStorage: Schema.optionalKey(
    GoogleCloudStorageSchema.annotate({ description: 'Required.' }),
  ),
  resultsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URL to the results in the Firebase Web Console.',
    }),
  ),
  toolResultsExecution: Schema.optionalKey(
    ToolResultsExecutionSchema.annotate({
      description: 'Output only. The tool results execution that results are written to.',
    }),
  ),
  toolResultsHistory: Schema.optionalKey(
    ToolResultsHistorySchema.annotate({
      description:
        'The tool results history that contains the tool results execution that results are written to. If not provided, the service will choose an appropriate value.',
    }),
  ),
}).annotate({ description: 'Locations where the results of running the test are stored.' })

export type ResultStorage = Schema.Schema.Type<typeof ResultStorageSchema>

export const ShardSchema = Schema.Struct({
  numShards: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The total number of shards.',
    }),
  ),
  shardIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The index of the shard among all the shards.',
    }),
  ),
  testTargetsForShard: Schema.optionalKey(
    TestTargetsForShardSchema.annotate({
      description: 'Output only. Test targets for each shard. Only set for manual sharding.',
    }),
  ),
}).annotate({ description: 'Output only. Details about the shard.' })

export type Shard = Schema.Schema.Type<typeof ShardSchema>

export const SystraceSetupSchema = Schema.Struct({
  durationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
    }),
  ),
})

export type SystraceSetup = Schema.Schema.Type<typeof SystraceSetupSchema>

export const TestDetailsSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
    }),
  ),
  progressMessages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
    }),
  ),
}).annotate({ description: 'Additional details about the progress of the running test.' })

export type TestDetails = Schema.Schema.Type<typeof TestDetailsSchema>

export const TestEnvironmentCatalogSchema = Schema.Struct({
  androidDeviceCatalog: Schema.optionalKey(
    AndroidDeviceCatalogSchema.annotate({ description: 'Supported Android devices.' }),
  ),
  deviceIpBlockCatalog: Schema.optionalKey(
    DeviceIpBlockCatalogSchema.annotate({
      description: 'The IP blocks used by devices in the test environment.',
    }),
  ),
  iosDeviceCatalog: Schema.optionalKey(
    IosDeviceCatalogSchema.annotate({ description: 'Supported iOS devices.' }),
  ),
  networkConfigurationCatalog: Schema.optionalKey(
    NetworkConfigurationCatalogSchema.annotate({
      description: 'Supported network configurations.',
    }),
  ),
  softwareCatalog: Schema.optionalKey(
    ProvidedSoftwareCatalogSchema.annotate({
      description: 'The software test environment provided by TestExecutionService.',
    }),
  ),
}).annotate({ description: 'A description of a test environment.' })

export type TestEnvironmentCatalog = Schema.Schema.Type<typeof TestEnvironmentCatalogSchema>

export const TestSetupSchema = Schema.Struct({
  account: Schema.optionalKey(
    AccountSchema.annotate({
      description: 'The device will be logged in on this account for the duration of the test.',
    }),
  ),
  additionalApks: Schema.optionalKey(
    Schema.Array(ApkSchema).annotate({
      description:
        'APKs to install in addition to those being directly tested. Currently capped at 100.',
    }),
  ),
  directoriesToPull: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
    }),
  ),
  dontAutograntPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to prevent all runtime permissions to be granted at app install',
    }),
  ),
  environmentVariables: Schema.optionalKey(
    Schema.Array(EnvironmentVariableSchema).annotate({
      description:
        'Environment variables to set for the test (only applicable for instrumentation tests).',
    }),
  ),
  filesToPush: Schema.optionalKey(
    Schema.Array(DeviceFileSchema).annotate({
      description: 'List of files to push to the device before starting the test.',
    }),
  ),
  networkProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
    }),
  ),
  systrace: Schema.optionalKey(
    SystraceSetupSchema.annotate({
      description:
        'Systrace configuration for the run. Deprecated: Systrace used Python 2 which was sunsetted on 2020-01-01. Systrace is no longer supported in the Cloud Testing API, and no Systrace file will be provided in the results.',
    }),
  ),
}).annotate({
  description: 'A description of how to set up the Android device prior to running the test.',
})

export type TestSetup = Schema.Schema.Type<typeof TestSetupSchema>

export const TestSpecificationSchema = Schema.Struct({
  androidInstrumentationTest: Schema.optionalKey(
    AndroidInstrumentationTestSchema.annotate({ description: 'An Android instrumentation test.' }),
  ),
  androidRoboTest: Schema.optionalKey(
    AndroidRoboTestSchema.annotate({ description: 'An Android robo test.' }),
  ),
  androidTestLoop: Schema.optionalKey(
    AndroidTestLoopSchema.annotate({ description: 'An Android Application with a Test Loop.' }),
  ),
  disablePerformanceMetrics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disables performance metrics recording. May reduce test latency.',
    }),
  ),
  disableVideoRecording: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disables video recording. May reduce test latency.' }),
  ),
  iosTestLoop: Schema.optionalKey(
    IosTestLoopSchema.annotate({ description: 'An iOS application with a test loop.' }),
  ),
  iosTestSetup: Schema.optionalKey(
    IosTestSetupSchema.annotate({ description: 'Test setup requirements for iOS.' }),
  ),
  iosXcTest: Schema.optionalKey(
    IosXcTestSchema.annotate({ description: 'An iOS XCTest, via an .xctestrun file.' }),
  ),
  testSetup: Schema.optionalKey(
    TestSetupSchema.annotate({
      description: 'Test setup requirements for Android e.g. files to install, bootstrap scripts.',
    }),
  ),
  testTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
    }),
  ),
}).annotate({ description: 'A description of how to run the test.' })

export type TestSpecification = Schema.Schema.Type<typeof TestSpecificationSchema>

export const ToolResultsStepSchema = Schema.Struct({
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A tool results execution ID.' }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A tool results history ID.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The cloud project that owns the tool results step.',
    }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A tool results step ID.' }),
  ),
}).annotate({
  description: 'Represents a tool results step resource. This has the results of a TestExecution.',
})

export type ToolResultsStep = Schema.Schema.Type<typeof ToolResultsStepSchema>

export const TestExecutionSchema = Schema.Struct({
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({
      description: 'Output only. How the host machine(s) are configured.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Unique id set by the service.' }),
  ),
  matrixId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Id of the containing TestMatrix.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The cloud project that owns the test execution.',
    }),
  ),
  shard: Schema.optionalKey(
    ShardSchema.annotate({ description: 'Output only. Details about the shard.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. Indicates the current progress of the test execution (e.g., FINISHED).',
    }),
  ),
  testDetails: Schema.optionalKey(
    TestDetailsSchema.annotate({
      description: 'Output only. Additional details about the running test.',
    }),
  ),
  testSpecification: Schema.optionalKey(
    TestSpecificationSchema.annotate({ description: 'Output only. How to run the test.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this test execution was initially created.',
    }),
  ),
  toolResultsStep: Schema.optionalKey(
    ToolResultsStepSchema.annotate({
      description: 'Output only. Where the results for this execution are written.',
    }),
  ),
}).annotate({ description: 'A single test executed in a single environment.' })

export type TestExecution = Schema.Schema.Type<typeof TestExecutionSchema>

export const TestMatrixSchema = Schema.Struct({
  clientInfo: Schema.optionalKey(
    ClientInfoSchema.annotate({
      description: 'Information about the client which invoked the test.',
    }),
  ),
  environmentMatrix: Schema.optionalKey(
    EnvironmentMatrixSchema.annotate({
      description: 'Required. The devices the tests are being executed on.',
    }),
  ),
  failFast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
    }),
  ),
  flakyTestAttempts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
    }),
  ),
  invalidMatrixDetails: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
    }),
  ),
  outcomeSummary: Schema.optionalKey(
    Schema.Literals([
      'OUTCOME_SUMMARY_UNSPECIFIED',
      'SUCCESS',
      'FAILURE',
      'INCONCLUSIVE',
      'SKIPPED',
    ]).annotate({
      description:
        'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cloud project that owns the test matrix.' }),
  ),
  resultStorage: Schema.optionalKey(
    ResultStorageSchema.annotate({
      description: 'Required. Where the results for the matrix are written.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. Indicates the current progress of the test matrix.' }),
  ),
  testExecutions: Schema.optionalKey(
    Schema.Array(TestExecutionSchema).annotate({
      description:
        'Output only. The list of test executions that the service creates for this matrix.',
    }),
  ),
  testMatrixId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Unique id set by the service.' }),
  ),
  testSpecification: Schema.optionalKey(
    TestSpecificationSchema.annotate({ description: 'Required. How to run the test.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this test matrix was initially created.',
    }),
  ),
}).annotate({
  description:
    'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
})

export type TestMatrix = Schema.Schema.Type<typeof TestMatrixSchema>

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
  json: Schema.toStandardSchemaV1(FileReferenceSchema),
  response: Schema.toStandardSchemaV1(GetApkDetailsResponseSchema),
})

export const postV1ProjectsProjectIdTestMatricesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestMatrixSchema),
  response: Schema.toStandardSchemaV1(TestMatrixSchema),
})

export const getV1ProjectsProjectIdTestMatricesTestMatrixIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, testMatrixId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(TestMatrixSchema),
})

export const postV1ProjectsProjectIdTestMatricesTestMatrixIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, testMatrixId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(CancelTestMatrixResponseSchema),
})

export const getV1TestEnvironmentCatalogEnvironmentTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentType: Schema.Literals([
        'ENVIRONMENT_TYPE_UNSPECIFIED',
        'ANDROID',
        'IOS',
        'NETWORK_CONFIGURATION',
        'PROVIDED_SOFTWARE',
        'DEVICE_IP_BLOCKS',
      ]),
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
      projectId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TestEnvironmentCatalogSchema),
})
