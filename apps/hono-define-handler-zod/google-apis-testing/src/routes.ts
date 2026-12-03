import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleAutoSchema = z
  .object({})
  .meta({
    description:
      'Enables automatic Google account login. If set, the service automatically generates a Google test account and adds it to the device, before executing the test. Note that test accounts might be reused. Many applications show their full set of functionalities when an account is present on the device. Logging into the device with these generated accounts allows testing more functionalities.',
  })

export type GoogleAuto = z.infer<typeof GoogleAutoSchema>

export const AccountSchema = z
  .object({
    googleAuto: GoogleAutoSchema.meta({
      description: 'An automatic google login account.',
    }).exactOptional(),
  })
  .meta({ description: 'Identifies an account and how to log into it.' })

export type Account = z.infer<typeof AccountSchema>

export const AndroidDeviceSchema = z
  .object({
    androidModelId: z
      .string()
      .meta({
        description:
          'Required. The id of the Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    androidVersionId: z
      .string()
      .meta({
        description:
          'Required. The id of the Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    orientation: z
      .string()
      .meta({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single Android device.' })

export type AndroidDevice = z.infer<typeof AndroidDeviceSchema>

export const PerAndroidVersionInfoSchema = z
  .object({
    deviceCapacity: z
      .enum([
        'DEVICE_CAPACITY_UNSPECIFIED',
        'DEVICE_CAPACITY_HIGH',
        'DEVICE_CAPACITY_MEDIUM',
        'DEVICE_CAPACITY_LOW',
        'DEVICE_CAPACITY_NONE',
      ])
      .meta({ description: 'The number of online devices for an Android version.' })
      .exactOptional(),
    versionId: z.string().meta({ description: 'An Android version.' }).exactOptional(),
  })
  .meta({ description: 'A version-specific information of an Android model.' })

export type PerAndroidVersionInfo = z.infer<typeof PerAndroidVersionInfoSchema>

export const AndroidModelSchema = z
  .object({
    brand: z
      .string()
      .meta({
        description: 'The company that this device is branded with. Example: "Google", "Samsung".',
      })
      .exactOptional(),
    codename: z
      .string()
      .meta({
        description:
          'The name of the industrial design. This corresponds to android.os.Build.DEVICE.',
      })
      .exactOptional(),
    form: z
      .enum(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR'])
      .meta({ description: 'Whether this device is virtual or physical.' })
      .exactOptional(),
    formFactor: z
      .enum(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE'])
      .meta({ description: 'Whether this device is a phone, tablet, wearable, etc.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      })
      .exactOptional(),
    lowFpsVideoRecording: z
      .boolean()
      .meta({
        description:
          'True if and only if tests with this model are recorded by stitching together screenshots. See use_low_spec_video_recording in device config.',
      })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'The manufacturer of this device.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The human-readable marketing name for this device model. Examples: "Nexus 5", "Galaxy S5".',
      })
      .exactOptional(),
    perVersionInfo: z
      .array(PerAndroidVersionInfoSchema)
      .meta({ description: 'Version-specific information of an Android model.' })
      .exactOptional(),
    screenDensity: z
      .int32()
      .meta({ description: 'Screen density in DPI. This corresponds to ro.sf.lcd_density' })
      .exactOptional(),
    screenX: z
      .int32()
      .meta({ description: 'Screen size in the horizontal (X) dimension measured in pixels.' })
      .exactOptional(),
    screenY: z
      .int32()
      .meta({ description: 'Screen size in the vertical (Y) dimension measured in pixels.' })
      .exactOptional(),
    supportedAbis: z
      .array(z.string())
      .meta({
        description:
          'The list of supported ABIs for this device. This corresponds to either android.os.Build.SUPPORTED_ABIS (for API level 21 and above) or android.os.Build.CPU_ABI/CPU_ABI2. The most preferred ABI is the first element in the list. Elements are optionally prefixed by "version_id:" (where version_id is the id of an AndroidVersion), denoting an ABI that is supported only on a particular version.',
      })
      .exactOptional(),
    supportedVersionIds: z
      .array(z.string())
      .meta({ description: 'The set of Android versions this device supports.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'URL of a thumbnail image (photo) of the device.' })
      .exactOptional(),
  })
  .meta({ description: 'A description of an Android device tests may be run on.' })

export type AndroidModel = z.infer<typeof AndroidModelSchema>

export const LocaleSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The id for this locale. Example: "en_US".' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A human-friendly name for this language/locale. Example: "English".' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'A human-friendly string representing the region for this locale. Example: "United States". Not present for every locale.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags for this dimension. Example: "default".' })
      .exactOptional(),
  })
  .meta({ description: 'A location/region designation for language.' })

export type Locale = z.infer<typeof LocaleSchema>

export const OrientationSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The id for this orientation. Example: "portrait".' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A human-friendly name for this orientation. Example: "portrait".' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags for this dimension. Example: "default".' })
      .exactOptional(),
  })
  .meta({ description: 'Screen orientation of the device.' })

export type Orientation = z.infer<typeof OrientationSchema>

export const AndroidRuntimeConfigurationSchema = z
  .object({
    locales: z
      .array(LocaleSchema)
      .meta({ description: 'The set of available locales.' })
      .exactOptional(),
    orientations: z
      .array(OrientationSchema)
      .meta({ description: 'The set of available orientations.' })
      .exactOptional(),
  })
  .meta({ description: 'Android configuration that can be selected at the time a test is run.' })

export type AndroidRuntimeConfiguration = z.infer<typeof AndroidRuntimeConfigurationSchema>

export const DistributionSchema = z
  .object({
    marketShare: z
      .number()
      .meta({
        description:
          'Output only. The estimated fraction (0-1) of the total market with this configuration.',
      })
      .exactOptional(),
    measurementTime: z
      .string()
      .meta({ description: 'Output only. The time this distribution was measured.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Data about the relative number of devices running a given configuration of the Android platform.',
  })

export type Distribution = z.infer<typeof DistributionSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const AndroidVersionSchema = z
  .object({
    apiLevel: z
      .int32()
      .meta({ description: 'The API level for this Android version. Examples: 18, 19.' })
      .exactOptional(),
    codeName: z
      .string()
      .meta({
        description: 'The code name for this Android version. Examples: "JellyBean", "KitKat".',
      })
      .exactOptional(),
    distribution: DistributionSchema.meta({
      description: 'Market share for this version.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An opaque id for this Android version. Use this id to invoke the TestExecutionService.',
      })
      .exactOptional(),
    releaseDate: DateSchema.meta({
      description: 'The date this Android version became available in the market.',
    }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      })
      .exactOptional(),
    versionString: z
      .string()
      .meta({
        description:
          'A string representing this version of the Android OS. Examples: "4.3", "4.4".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A version of the Android OS.' })

export type AndroidVersion = z.infer<typeof AndroidVersionSchema>

export const AndroidDeviceCatalogSchema = z
  .object({
    models: z
      .array(AndroidModelSchema)
      .meta({ description: 'The set of supported Android device models.' })
      .exactOptional(),
    runtimeConfiguration: AndroidRuntimeConfigurationSchema.meta({
      description: 'The set of supported runtime configurations.',
    }).exactOptional(),
    versions: z
      .array(AndroidVersionSchema)
      .meta({ description: 'The set of supported Android OS versions.' })
      .exactOptional(),
  })
  .meta({ description: 'The currently supported Android devices.' })

export type AndroidDeviceCatalog = z.infer<typeof AndroidDeviceCatalogSchema>

export const AndroidDeviceListSchema = z
  .object({
    androidDevices: z
      .array(AndroidDeviceSchema)
      .meta({ description: 'Required. A list of Android devices.' })
      .exactOptional(),
  })
  .meta({
    description: 'A list of Android device configurations in which the test is to be executed.',
  })

export type AndroidDeviceList = z.infer<typeof AndroidDeviceListSchema>

export const FileReferenceSchema = z
  .object({
    gcsPath: z
      .string()
      .meta({
        description:
          'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a file, used for user inputs.' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const AppBundleSchema = z
  .object({
    bundleLocation: FileReferenceSchema.meta({
      description: '.aab file representing the app bundle under test.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An Android App Bundle file format, containing a BundleConfig.pb file, a base module directory, zero or more dynamic feature module directories. See https://developer.android.com/guide/app-bundle/build for guidance on building App Bundles.',
  })

export type AppBundle = z.infer<typeof AppBundleSchema>

export const TestTargetsForShardSchema = z
  .object({
    testTargets: z
      .array(z.string())
      .meta({
        description:
          'Group of packages, classes, and/or test methods to be run for each shard. The targets need to be specified in AndroidJUnitRunner argument format. For example, "package com.my.packages" "class com.my.package.MyClass". The number of test_targets must be greater than 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Test targets for a shard.' })

export type TestTargetsForShard = z.infer<typeof TestTargetsForShardSchema>

export const ManualShardingSchema = z
  .object({
    testTargetsForShard: z
      .array(TestTargetsForShardSchema)
      .meta({
        description:
          'Required. Group of packages, classes, and/or test methods to be run for each manually-created shard. You must specify at least one shard if this field is present. When you select one or more physical devices, the number of repeated test_targets_for_shard must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Shards test cases into the specified groups of packages, classes, and/or methods. With manual sharding enabled, specifying test targets via environment_variables or in InstrumentationTest is invalid.',
  })

export type ManualSharding = z.infer<typeof ManualShardingSchema>

export const UniformShardingSchema = z
  .object({
    numShards: z
      .int32()
      .meta({
        description:
          'Required. The total number of shards to create. This must always be a positive number that is no greater than the total number of test cases. When you select one or more physical devices, the number of shards must be <= 50. When you select one or more ARM virtual devices, it must be <= 100. When you select only x86 virtual devices, it must be <= 500.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Uniformly shards test cases given a total number of shards. For instrumentation tests, it will be translated to "-e numShard" and "-e shardIndex" AndroidJUnitRunner arguments. With uniform sharding enabled, specifying either of these sharding arguments via `environment_variables` is invalid. Based on the sharding mechanism AndroidJUnitRunner uses, there is no guarantee that test cases will be distributed uniformly across all shards.',
  })

export type UniformSharding = z.infer<typeof UniformShardingSchema>

export const ShardingOptionSchema = z
  .object({
    manualSharding: ManualShardingSchema.meta({
      description:
        'Shards test cases into the specified groups of packages, classes, and/or methods.',
    }).exactOptional(),
    uniformSharding: UniformShardingSchema.meta({
      description: 'Uniformly shards test cases given a total number of shards.',
    }).exactOptional(),
  })
  .meta({ description: 'Options for enabling sharding.' })

export type ShardingOption = z.infer<typeof ShardingOptionSchema>

export const AndroidInstrumentationTestSchema = z
  .object({
    appApk: FileReferenceSchema.meta({
      description: 'The APK for the application under test.',
    }).exactOptional(),
    appBundle: AppBundleSchema.meta({
      description: 'A multi-apk app bundle for the application under test.',
    }).exactOptional(),
    appPackageId: z
      .string()
      .meta({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      })
      .exactOptional(),
    orchestratorOption: z
      .enum(['ORCHESTRATOR_OPTION_UNSPECIFIED', 'USE_ORCHESTRATOR', 'DO_NOT_USE_ORCHESTRATOR'])
      .meta({
        description:
          'The option of whether running each test within its own invocation of instrumentation with Android Test Orchestrator or not. ** Orchestrator is only compatible with AndroidJUnitRunner version 1.1 or higher! ** Orchestrator offers the following benefits: - No shared state - Crashes are isolated - Logs are scoped per test See for more information about Android Test Orchestrator. If not set, the test will be run without the orchestrator.',
      })
      .exactOptional(),
    shardingOption: ShardingOptionSchema.meta({
      description: 'The option to run tests in multiple shards in parallel.',
    }).exactOptional(),
    testApk: FileReferenceSchema.meta({
      description: 'Required. The APK containing the test code to be executed.',
    }).exactOptional(),
    testPackageId: z
      .string()
      .meta({
        description:
          "The java package for the test to be executed. The default value is determined by examining the application's manifest.",
      })
      .exactOptional(),
    testRunnerClass: z
      .string()
      .meta({
        description:
          "The InstrumentationTestRunner class. The default value is determined by examining the application's manifest.",
      })
      .exactOptional(),
    testTargets: z
      .array(z.string())
      .meta({
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. Android instrumentation tests run an application APK and test APK inside the same process on a virtual or physical AndroidDevice. They also specify a test runner class, such as com.google.GoogleTestRunner, which can vary on the specific instrumentation framework chosen. See for more information on types of Android tests.',
  })

export type AndroidInstrumentationTest = z.infer<typeof AndroidInstrumentationTestSchema>

export const AndroidMatrixSchema = z
  .object({
    androidModelIds: z
      .array(z.string())
      .meta({
        description:
          'Required. The ids of the set of Android device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    androidVersionIds: z
      .array(z.string())
      .meta({
        description:
          'Required. The ids of the set of Android OS version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    locales: z
      .array(z.string())
      .meta({
        description:
          'Required. The set of locales the test device will enable for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    orientations: z
      .array(z.string())
      .meta({
        description:
          'Required. The set of orientations to test with. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of Android device configuration permutations is defined by the the cross-product of the given axes. Internally, the given AndroidMatrix will be expanded into a set of AndroidDevices. Only supported permutations will be instantiated. Invalid permutations (e.g., incompatible models/versions) are ignored.',
  })

export type AndroidMatrix = z.infer<typeof AndroidMatrixSchema>

export const RoboDirectiveSchema = z
  .object({
    actionType: z
      .enum(['ACTION_TYPE_UNSPECIFIED', 'SINGLE_CLICK', 'ENTER_TEXT', 'IGNORE'])
      .meta({
        description:
          'Required. The type of action that Robo should perform on the specified element.',
      })
      .exactOptional(),
    inputText: z
      .string()
      .meta({
        description:
          'The text that Robo is directed to set. If left empty, the directive will be treated as a CLICK on the element matching the resource_name.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Required. The android resource name of the target UI element. For example, in Java: R.string.foo in xml: @string/foo Only the "foo" part is needed. Reference doc: https://developer.android.com/guide/topics/resources/accessing-resources.html',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Directs Robo to interact with a specific UI element if it is encountered during the crawl. Currently, Robo can perform text entry or element click.',
  })

export type RoboDirective = z.infer<typeof RoboDirectiveSchema>

export const LauncherActivityIntentSchema = z
  .object({})
  .meta({ description: 'Specifies an intent that starts the main launcher activity.' })

export type LauncherActivityIntent = z.infer<typeof LauncherActivityIntentSchema>

export const StartActivityIntentSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'Action name. Required for START_ACTIVITY.' })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({ description: 'Intent categories to set on the intent.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URI for the action.' }).exactOptional(),
  })
  .meta({ description: 'A starting intent specified by an action, uri, and categories.' })

export type StartActivityIntent = z.infer<typeof StartActivityIntentSchema>

export const RoboStartingIntentSchema = z
  .object({
    launcherActivity: LauncherActivityIntentSchema.meta({
      description: 'An intent that starts the main launcher activity.',
    }).exactOptional(),
    startActivity: StartActivityIntentSchema.meta({
      description: 'An intent that starts an activity with specific details.',
    }).exactOptional(),
    timeout: z
      .string()
      .meta({ description: 'Timeout in seconds for each intent.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for specifying the start activities to crawl.' })

export type RoboStartingIntent = z.infer<typeof RoboStartingIntentSchema>

export const AndroidRoboTestSchema = z
  .object({
    appApk: FileReferenceSchema.meta({
      description: 'The APK for the application under test.',
    }).exactOptional(),
    appBundle: AppBundleSchema.meta({
      description: 'A multi-apk app bundle for the application under test.',
    }).exactOptional(),
    appInitialActivity: z
      .string()
      .meta({ description: 'The initial activity that should be used to start the app.' })
      .exactOptional(),
    appPackageId: z
      .string()
      .meta({
        description:
          "The java package for the application under test. The default value is determined by examining the application's manifest.",
      })
      .exactOptional(),
    maxDepth: z
      .int32()
      .meta({
        description:
          'The max depth of the traversal stack Robo can explore. Needs to be at least 2 to make Robo explore the app beyond the first activity. Default is 50.',
      })
      .exactOptional(),
    maxSteps: z
      .int32()
      .meta({ description: 'The max number of steps Robo can execute. Default is no limit.' })
      .exactOptional(),
    roboDirectives: z
      .array(RoboDirectiveSchema)
      .meta({
        description:
          'A set of directives Robo should apply during the crawl. This allows users to customize the crawl. For example, the username and password for a test account can be provided.',
      })
      .exactOptional(),
    roboMode: z
      .enum(['ROBO_MODE_UNSPECIFIED', 'ROBO_VERSION_1', 'ROBO_VERSION_2'])
      .meta({
        description:
          'The mode in which Robo should run. Most clients should allow the server to populate this field automatically.',
      })
      .exactOptional(),
    roboScript: FileReferenceSchema.meta({
      description:
        'A JSON file with a sequence of actions Robo should perform as a prologue for the crawl.',
    }).exactOptional(),
    startingIntents: z
      .array(RoboStartingIntentSchema)
      .meta({
        description:
          'The intents used to launch the app for the crawl. If none are provided, then the main launcher activity is launched. If some are provided, then only those provided are launched (the main launcher activity must be provided explicitly).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an android application that explores the application on a virtual or physical Android Device, finding culprits and crashes as it goes.',
  })

export type AndroidRoboTest = z.infer<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = z
  .object({
    appApk: FileReferenceSchema.meta({
      description: 'The APK for the application under test.',
    }).exactOptional(),
    appBundle: AppBundleSchema.meta({
      description: 'A multi-apk app bundle for the application under test.',
    }).exactOptional(),
    appPackageId: z
      .string()
      .meta({
        description:
          "The java package for the application under test. The default is determined by examining the application's manifest.",
      })
      .exactOptional(),
    scenarioLabels: z
      .array(z.string())
      .meta({
        description:
          "The list of scenario labels that should be run during the test. The scenario labels should map to labels defined in the application's manifest. For example, player_experience and com.google.test.loops.player_experience add all of the loops labeled in the manifest with the com.google.test.loops.player_experience name to the execution. Scenarios can also be specified in the scenarios field.",
      })
      .exactOptional(),
    scenarios: z
      .array(z.int32())
      .meta({
        description:
          "The list of scenarios that should be run during the test. The default is all test loops, derived from the application's manifest.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an Android Application with a Test Loop. The intent \\ will be implicitly added, since Games is the only user of this api, for the time being.',
  })

export type AndroidTestLoop = z.infer<typeof AndroidTestLoopSchema>

export const ApkSchema = z
  .object({
    location: FileReferenceSchema.meta({
      description: 'The path to an APK to be installed on the device before the test begins.',
    }).exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          "The java package for the APK to be installed. Value is determined by examining the application's manifest.",
      })
      .exactOptional(),
  })
  .meta({ description: 'An Android package file to install.' })

export type Apk = z.infer<typeof ApkSchema>

export const IntentFilterSchema = z
  .object({
    actionNames: z
      .array(z.string())
      .meta({ description: 'The android:name value of the tag.' })
      .exactOptional(),
    categoryNames: z
      .array(z.string())
      .meta({ description: 'The android:name value of the tag.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The android:mimeType value of the tag.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The section of an tag. https://developer.android.com/guide/topics/manifest/intent-filter-element.html',
  })

export type IntentFilter = z.infer<typeof IntentFilterSchema>

export const MetadataSchema = z
  .object({
    name: z.string().meta({ description: 'The android:name value' }).exactOptional(),
    value: z.string().meta({ description: 'The android:value value' }).exactOptional(),
  })
  .meta({
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/meta-data-element.html',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const UsesFeatureSchema = z
  .object({
    isRequired: z.boolean().meta({ description: 'The android:required value' }).exactOptional(),
    name: z.string().meta({ description: 'The android:name value' }).exactOptional(),
  })
  .meta({
    description:
      'A tag within a manifest. https://developer.android.com/guide/topics/manifest/uses-feature-element.html',
  })

export type UsesFeature = z.infer<typeof UsesFeatureSchema>

export const ApkManifestSchema = z
  .object({
    applicationLabel: z
      .string()
      .meta({ description: 'User-readable name for the application.' })
      .exactOptional(),
    intentFilters: z.array(IntentFilterSchema).exactOptional(),
    maxSdkVersion: z
      .int32()
      .meta({ description: 'Maximum API level on which the application is designed to run.' })
      .exactOptional(),
    metadata: z
      .array(MetadataSchema)
      .meta({ description: 'Meta-data tags defined in the manifest.' })
      .exactOptional(),
    minSdkVersion: z
      .int32()
      .meta({ description: 'Minimum API level required for the application to run.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description: 'Full Java-style package name for this application, e.g. "com.example.foo".',
      })
      .exactOptional(),
    targetSdkVersion: z
      .int32()
      .meta({ description: 'Specifies the API Level on which the application is designed to run.' })
      .exactOptional(),
    usesFeature: z
      .array(UsesFeatureSchema)
      .meta({ description: 'Feature usage tags defined in the manifest.' })
      .exactOptional(),
    usesPermission: z
      .array(z.string())
      .meta({ description: 'Permissions declared to be used by the application' })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({ description: 'Version number used internally by the app.' })
      .exactOptional(),
    versionName: z.string().meta({ description: 'Version number shown to users.' }).exactOptional(),
  })
  .meta({
    description:
      'An Android app manifest. See http://developer.android.com/guide/topics/manifest/manifest-intro.html',
  })

export type ApkManifest = z.infer<typeof ApkManifestSchema>

export const ApkDetailSchema = z
  .object({ apkManifest: ApkManifestSchema.exactOptional() })
  .meta({
    description:
      'Android application details based on application manifest and apk archive contents.',
  })

export type ApkDetail = z.infer<typeof ApkDetailSchema>

export const CancelTestMatrixResponseSchema = z
  .object({
    testState: z
      .enum([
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
      ])
      .meta({
        description:
          'The current rolled-up state of the test matrix. If this state is already final, then the cancelation request will have no effect.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing the current state of the specified test matrix.' })

export type CancelTestMatrixResponse = z.infer<typeof CancelTestMatrixResponseSchema>

export const ClientInfoDetailSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'Required. The key of detailed client information.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Required. The value of detailed client information.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Key-value pair of detailed information about the client which invoked the test. Examples: {'Version', '1.0'}, {'Release Track', 'BETA'}.",
  })

export type ClientInfoDetail = z.infer<typeof ClientInfoDetailSchema>

export const ClientInfoSchema = z
  .object({
    clientInfoDetails: z
      .array(ClientInfoDetailSchema)
      .meta({ description: 'The list of detailed information about client.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Client name, such as gcloud.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the client which invoked the test.' })

export type ClientInfo = z.infer<typeof ClientInfoSchema>

export const ObbFileSchema = z
  .object({
    obb: FileReferenceSchema.meta({
      description: 'Required. Opaque Binary Blob (OBB) file(s) to install on the device.',
    }).exactOptional(),
    obbFileName: z
      .string()
      .meta({
        description:
          'Required. OBB file name which must conform to the format as specified by Android e.g. [main|patch].0300110.com.example.android.obb which will be installed into \\/Android/obb/\\/ on the device.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An opaque binary blob file to install on the device before the test starts.',
  })

export type ObbFile = z.infer<typeof ObbFileSchema>

export const RegularFileSchema = z
  .object({
    content: FileReferenceSchema.meta({
      description: 'Required. The source file.',
    }).exactOptional(),
    devicePath: z
      .string()
      .meta({
        description:
          'Required. Where to put the content on the device. Must be an absolute, allowlisted path. If the file exists, it will be replaced. The following device-side directories and any of their subdirectories are allowlisted: ${EXTERNAL_STORAGE}, /sdcard, or /storage ${ANDROID_DATA}/local/tmp, or /data/local/tmp Specifying a path outside of these directory trees is invalid. The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device and copy the file there. It is strongly advised to use the Environment API in app and test code to access files on the device in a portable way.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A file or directory to install on the device before the test starts.' })

export type RegularFile = z.infer<typeof RegularFileSchema>

export const DeviceFileSchema = z
  .object({
    obbFile: ObbFileSchema.meta({
      description: 'A reference to an opaque binary blob file.',
    }).exactOptional(),
    regularFile: RegularFileSchema.meta({
      description: 'A reference to a regular file.',
    }).exactOptional(),
  })
  .meta({ description: 'A single device file description.' })

export type DeviceFile = z.infer<typeof DeviceFileSchema>

export const DeviceIpBlockSchema = z
  .object({
    addedDate: DateSchema.meta({
      description: 'The date this block was added to Firebase Test Lab',
    }).exactOptional(),
    block: z
      .string()
      .meta({ description: 'An IP address block in CIDR notation eg: 34.68.194.64/29' })
      .exactOptional(),
    form: z
      .enum(['DEVICE_FORM_UNSPECIFIED', 'VIRTUAL', 'PHYSICAL', 'EMULATOR'])
      .meta({ description: 'Whether this block is used by physical or virtual devices' })
      .exactOptional(),
  })
  .meta({ description: 'A single device IP block' })

export type DeviceIpBlock = z.infer<typeof DeviceIpBlockSchema>

export const DeviceIpBlockCatalogSchema = z
  .object({
    ipBlocks: z
      .array(DeviceIpBlockSchema)
      .meta({ description: 'The device IP blocks used by Firebase Test Lab' })
      .exactOptional(),
  })
  .meta({ description: 'List of IP blocks used by the Firebase Test Lab' })

export type DeviceIpBlockCatalog = z.infer<typeof DeviceIpBlockCatalogSchema>

export const IosDeviceSchema = z
  .object({
    iosModelId: z
      .string()
      .meta({
        description:
          'Required. The id of the iOS device to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    iosVersionId: z
      .string()
      .meta({
        description:
          'Required. The id of the iOS major software version to be used. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'Required. The locale the test device used for testing. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
    orientation: z
      .string()
      .meta({
        description:
          'Required. How the device is oriented during the test. Use the TestEnvironmentDiscoveryService to get supported options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single iOS device.' })

export type IosDevice = z.infer<typeof IosDeviceSchema>

export const EnvironmentSchema = z
  .object({
    androidDevice: AndroidDeviceSchema.meta({
      description: 'An Android device which must be used with an Android test.',
    }).exactOptional(),
    iosDevice: IosDeviceSchema.meta({
      description: 'An iOS device which must be used with an iOS test.',
    }).exactOptional(),
  })
  .meta({ description: 'The environment in which the test is run.' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const IosDeviceListSchema = z
  .object({
    iosDevices: z
      .array(IosDeviceSchema)
      .meta({ description: 'Required. A list of iOS devices.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of iOS device configurations in which the test is to be executed.' })

export type IosDeviceList = z.infer<typeof IosDeviceListSchema>

export const EnvironmentMatrixSchema = z
  .object({
    androidDeviceList: AndroidDeviceListSchema.meta({
      description: 'A list of Android devices; the test will be run only on the specified devices.',
    }).exactOptional(),
    androidMatrix: AndroidMatrixSchema.meta({
      description: 'A matrix of Android devices.',
    }).exactOptional(),
    iosDeviceList: IosDeviceListSchema.meta({
      description: 'A list of iOS devices.',
    }).exactOptional(),
  })
  .meta({ description: 'The matrix of environments in which the test is to be executed.' })

export type EnvironmentMatrix = z.infer<typeof EnvironmentMatrixSchema>

export const EnvironmentVariableSchema = z
  .object({
    key: z.string().meta({ description: 'Key for the environment variable.' }).exactOptional(),
    value: z.string().meta({ description: 'Value for the environment variable.' }).exactOptional(),
  })
  .meta({ description: 'A key-value pair passed as an environment variable to the test.' })

export type EnvironmentVariable = z.infer<typeof EnvironmentVariableSchema>

export const GetApkDetailsResponseSchema = z
  .object({
    apkDetail: ApkDetailSchema.meta({ description: 'Details of the Android APK.' }).exactOptional(),
  })
  .meta({
    description: 'Response containing the details of the specified Android application APK.',
  })

export type GetApkDetailsResponse = z.infer<typeof GetApkDetailsResponseSchema>

export const GoogleCloudStorageSchema = z
  .object({
    gcsPath: z
      .string()
      .meta({
        description:
          'Required. The path to a directory in GCS that will eventually contain the results for this test. The requesting user must have write access on the bucket in the supplied path.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A storage location within Google cloud storage (GCS).' })

export type GoogleCloudStorage = z.infer<typeof GoogleCloudStorageSchema>

export const PerIosVersionInfoSchema = z
  .object({
    deviceCapacity: z
      .enum([
        'DEVICE_CAPACITY_UNSPECIFIED',
        'DEVICE_CAPACITY_HIGH',
        'DEVICE_CAPACITY_MEDIUM',
        'DEVICE_CAPACITY_LOW',
        'DEVICE_CAPACITY_NONE',
      ])
      .meta({ description: 'The number of online devices for an iOS version.' })
      .exactOptional(),
    versionId: z.string().meta({ description: 'An iOS version.' }).exactOptional(),
  })
  .meta({ description: 'A version-specific information of an iOS model.' })

export type PerIosVersionInfo = z.infer<typeof PerIosVersionInfoSchema>

export const IosModelSchema = z
  .object({
    deviceCapabilities: z
      .array(z.string())
      .meta({
        description:
          'Device capabilities. Copied from https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html',
      })
      .exactOptional(),
    formFactor: z
      .enum(['DEVICE_FORM_FACTOR_UNSPECIFIED', 'PHONE', 'TABLET', 'WEARABLE'])
      .meta({ description: 'Whether this device is a phone, tablet, wearable, etc.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique opaque id for this model. Use this for invoking the TestExecutionService.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The human-readable name for this device model. Examples: "iPhone 4s", "iPad Mini 2".',
      })
      .exactOptional(),
    perVersionInfo: z
      .array(PerIosVersionInfoSchema)
      .meta({ description: 'Version-specific information of an iOS model.' })
      .exactOptional(),
    screenDensity: z.int32().meta({ description: 'Screen density in DPI.' }).exactOptional(),
    screenX: z
      .int32()
      .meta({ description: 'Screen size in the horizontal (X) dimension measured in pixels.' })
      .exactOptional(),
    screenY: z
      .int32()
      .meta({ description: 'Screen size in the vertical (Y) dimension measured in pixels.' })
      .exactOptional(),
    supportedVersionIds: z
      .array(z.string())
      .meta({ description: 'The set of iOS major software versions this device supports.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A description of an iOS device tests may be run on.' })

export type IosModel = z.infer<typeof IosModelSchema>

export const IosRuntimeConfigurationSchema = z
  .object({
    locales: z
      .array(LocaleSchema)
      .meta({ description: 'The set of available locales.' })
      .exactOptional(),
    orientations: z
      .array(OrientationSchema)
      .meta({ description: 'The set of available orientations.' })
      .exactOptional(),
  })
  .meta({ description: 'iOS configuration that can be selected at the time a test is run.' })

export type IosRuntimeConfiguration = z.infer<typeof IosRuntimeConfigurationSchema>

export const IosVersionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An opaque id for this iOS version. Use this id to invoke the TestExecutionService.',
      })
      .exactOptional(),
    majorVersion: z
      .int32()
      .meta({ description: 'An integer representing the major iOS version. Examples: "8", "9".' })
      .exactOptional(),
    minorVersion: z
      .int32()
      .meta({ description: 'An integer representing the minor iOS version. Examples: "1", "2".' })
      .exactOptional(),
    supportedXcodeVersionIds: z
      .array(z.string())
      .meta({ description: 'The available Xcode versions for this version.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Tags for this dimension. Examples: "default", "preview", "deprecated".',
      })
      .exactOptional(),
  })
  .meta({ description: 'An iOS version.' })

export type IosVersion = z.infer<typeof IosVersionSchema>

export const XcodeVersionSchema = z
  .object({
    tags: z
      .array(z.string())
      .meta({ description: 'Tags for this Xcode version. Example: "default".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The id for this version. Example: "9.2".' })
      .exactOptional(),
  })
  .meta({ description: 'An Xcode version that an iOS version is compatible with.' })

export type XcodeVersion = z.infer<typeof XcodeVersionSchema>

export const IosDeviceCatalogSchema = z
  .object({
    models: z
      .array(IosModelSchema)
      .meta({ description: 'The set of supported iOS device models.' })
      .exactOptional(),
    runtimeConfiguration: IosRuntimeConfigurationSchema.meta({
      description: 'The set of supported runtime configurations.',
    }).exactOptional(),
    versions: z
      .array(IosVersionSchema)
      .meta({ description: 'The set of supported iOS software versions.' })
      .exactOptional(),
    xcodeVersions: z
      .array(XcodeVersionSchema)
      .meta({ description: 'The set of supported Xcode versions.' })
      .exactOptional(),
  })
  .meta({ description: 'The currently supported iOS devices.' })

export type IosDeviceCatalog = z.infer<typeof IosDeviceCatalogSchema>

export const IosDeviceFileSchema = z
  .object({
    bundleId: z
      .string()
      .meta({
        description:
          'The bundle id of the app where this file lives. iOS apps sandbox their own filesystem, so app files must specify which app installed on the device.',
      })
      .exactOptional(),
    content: FileReferenceSchema.meta({ description: 'The source file' }).exactOptional(),
    devicePath: z
      .string()
      .meta({
        description: "Location of the file on the device, inside the app's sandboxed filesystem",
      })
      .exactOptional(),
  })
  .meta({ description: 'A file or directory to install on the device before the test starts.' })

export type IosDeviceFile = z.infer<typeof IosDeviceFileSchema>

export const IosTestLoopSchema = z
  .object({
    appBundleId: z
      .string()
      .meta({ description: 'Output only. The bundle id for the application under test.' })
      .exactOptional(),
    appIpa: FileReferenceSchema.meta({
      description: 'Required. The .ipa of the application to test.',
    }).exactOptional(),
    scenarios: z
      .array(z.int32())
      .meta({
        description:
          'The list of scenarios that should be run during the test. Defaults to the single scenario 0 if unspecified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an iOS application that implements one or more game loop scenarios. This test type accepts an archived application (.ipa file) and a list of integer scenarios that will be executed on the app sequentially.',
  })

export type IosTestLoop = z.infer<typeof IosTestLoopSchema>

export const IosTestSetupSchema = z
  .object({
    additionalIpas: z
      .array(FileReferenceSchema)
      .meta({ description: 'iOS apps to install in addition to those being directly tested.' })
      .exactOptional(),
    networkProfile: z
      .string()
      .meta({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      })
      .exactOptional(),
    pullDirectories: z
      .array(IosDeviceFileSchema)
      .meta({
        description:
          "List of directories on the device to upload to Cloud Storage at the end of the test. Directories should either be in a shared directory (such as /private/var/mobile/Media) or within an accessible directory inside the app's filesystem (such as /Documents) by specifying the bundle ID.",
      })
      .exactOptional(),
    pushFiles: z
      .array(IosDeviceFileSchema)
      .meta({ description: 'List of files to push to the device before starting the test.' })
      .exactOptional(),
  })
  .meta({ description: 'A description of how to set up an iOS device prior to running the test.' })

export type IosTestSetup = z.infer<typeof IosTestSetupSchema>

export const IosXcTestSchema = z
  .object({
    appBundleId: z
      .string()
      .meta({ description: 'Output only. The bundle id for the application under test.' })
      .exactOptional(),
    testSpecialEntitlements: z
      .boolean()
      .meta({
        description:
          'The option to test special app entitlements. Setting this would re-sign the app having special entitlements with an explicit application-identifier. Currently supports testing aps-environment entitlement.',
      })
      .exactOptional(),
    testsZip: FileReferenceSchema.meta({
      description:
        'Required. The .zip containing the .xctestrun file and the contents of the DerivedData/Build/Products directory. The .xctestrun file in this zip is ignored if the xctestrun field is specified.',
    }).exactOptional(),
    xcodeVersion: z
      .string()
      .meta({
        description:
          'The Xcode version that should be used for the test. Use the TestEnvironmentDiscoveryService to get supported options. Defaults to the latest Xcode version Firebase Test Lab supports.',
      })
      .exactOptional(),
    xctestrun: FileReferenceSchema.meta({
      description:
        'An .xctestrun file that will override the .xctestrun file in the tests zip. Because the .xctestrun file contains environment variables along with test methods to run and/or ignore, this can be useful for sharding tests. Default is taken from the tests zip.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A test of an iOS application that uses the XCTest framework. Xcode supports the option to "build for testing", which generates an .xctestrun file that contains a test specification (arguments, test methods, etc). This test type accepts a zip file containing the .xctestrun file and the corresponding contents of the Build/Products directory that contains all the binaries needed to run the tests.',
  })

export type IosXcTest = z.infer<typeof IosXcTestSchema>

export const TrafficRuleSchema = z
  .object({
    bandwidth: z.float32().meta({ description: 'Bandwidth in kbits/second.' }).exactOptional(),
    burst: z.float32().meta({ description: 'Burst size in kbits.' }).exactOptional(),
    delay: z.string().meta({ description: 'Packet delay, must be >= 0.' }).exactOptional(),
    packetDuplicationRatio: z
      .float32()
      .meta({ description: 'Packet duplication ratio (0.0 - 1.0).' })
      .exactOptional(),
    packetLossRatio: z
      .float32()
      .meta({ description: 'Packet loss ratio (0.0 - 1.0).' })
      .exactOptional(),
  })
  .meta({ description: 'Network emulation parameters.' })

export type TrafficRule = z.infer<typeof TrafficRuleSchema>

export const NetworkConfigurationSchema = z.object({
  downRule: TrafficRuleSchema.meta({
    description: 'The emulation rule applying to the download traffic.',
  }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique opaque id for this network traffic configuration.' })
    .exactOptional(),
  upRule: TrafficRuleSchema.meta({
    description: 'The emulation rule applying to the upload traffic.',
  }).exactOptional(),
})

export type NetworkConfiguration = z.infer<typeof NetworkConfigurationSchema>

export const NetworkConfigurationCatalogSchema = z.object({
  configurations: z.array(NetworkConfigurationSchema).exactOptional(),
})

export type NetworkConfigurationCatalog = z.infer<typeof NetworkConfigurationCatalogSchema>

export const ProvidedSoftwareCatalogSchema = z
  .object({
    androidxOrchestratorVersion: z
      .string()
      .meta({
        description:
          'A string representing the current version of AndroidX Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#androidx.test:orchestrator.',
      })
      .exactOptional(),
    orchestratorVersion: z
      .string()
      .meta({
        description:
          'Deprecated: Use AndroidX Test Orchestrator going forward. A string representing the current version of Android Test Orchestrator that is used in the environment. The package is available at https://maven.google.com/web/index.html#com.android.support.test:orchestrator.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The currently provided software environment on the devices under test.' })

export type ProvidedSoftwareCatalog = z.infer<typeof ProvidedSoftwareCatalogSchema>

export const ToolResultsExecutionSchema = z
  .object({
    executionId: z
      .string()
      .meta({ description: 'Output only. A tool results execution ID.' })
      .exactOptional(),
    historyId: z
      .string()
      .meta({ description: 'Output only. A tool results history ID.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. The cloud project that owns the tool results execution.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a tool results execution resource. This has the results of a TestMatrix.',
  })

export type ToolResultsExecution = z.infer<typeof ToolResultsExecutionSchema>

export const ToolResultsHistorySchema = z
  .object({
    historyId: z
      .string()
      .meta({ description: 'Required. A tool results history ID.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. The cloud project that owns the tool results history.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a tool results history resource.' })

export type ToolResultsHistory = z.infer<typeof ToolResultsHistorySchema>

export const ResultStorageSchema = z
  .object({
    googleCloudStorage: GoogleCloudStorageSchema.meta({ description: 'Required.' }).exactOptional(),
    resultsUrl: z
      .string()
      .meta({ description: 'Output only. URL to the results in the Firebase Web Console.' })
      .exactOptional(),
    toolResultsExecution: ToolResultsExecutionSchema.meta({
      description: 'Output only. The tool results execution that results are written to.',
    }).exactOptional(),
    toolResultsHistory: ToolResultsHistorySchema.meta({
      description:
        'The tool results history that contains the tool results execution that results are written to. If not provided, the service will choose an appropriate value.',
    }).exactOptional(),
  })
  .meta({ description: 'Locations where the results of running the test are stored.' })

export type ResultStorage = z.infer<typeof ResultStorageSchema>

export const ShardSchema = z
  .object({
    numShards: z
      .int32()
      .meta({ description: 'Output only. The total number of shards.' })
      .exactOptional(),
    shardIndex: z
      .int32()
      .meta({ description: 'Output only. The index of the shard among all the shards.' })
      .exactOptional(),
    testTargetsForShard: TestTargetsForShardSchema.meta({
      description: 'Output only. Test targets for each shard. Only set for manual sharding.',
    }).exactOptional(),
  })
  .meta({ description: 'Output only. Details about the shard.' })

export type Shard = z.infer<typeof ShardSchema>

export const SystraceSetupSchema = z.object({
  durationSeconds: z
    .int32()
    .meta({
      description:
        'Systrace duration in seconds. Should be between 1 and 30 seconds. 0 disables systrace.',
    })
    .exactOptional(),
})

export type SystraceSetup = z.infer<typeof SystraceSetupSchema>

export const TestDetailsSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          'Output only. If the TestState is ERROR, then this string will contain human-readable details about the error.',
      })
      .exactOptional(),
    progressMessages: z
      .array(z.string())
      .meta({
        description:
          'Output only. Human-readable, detailed descriptions of the test\'s progress. For example: "Provisioning a device", "Starting Test". During the course of execution new data may be appended to the end of progress_messages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional details about the progress of the running test.' })

export type TestDetails = z.infer<typeof TestDetailsSchema>

export const TestEnvironmentCatalogSchema = z
  .object({
    androidDeviceCatalog: AndroidDeviceCatalogSchema.meta({
      description: 'Supported Android devices.',
    }).exactOptional(),
    deviceIpBlockCatalog: DeviceIpBlockCatalogSchema.meta({
      description: 'The IP blocks used by devices in the test environment.',
    }).exactOptional(),
    iosDeviceCatalog: IosDeviceCatalogSchema.meta({
      description: 'Supported iOS devices.',
    }).exactOptional(),
    networkConfigurationCatalog: NetworkConfigurationCatalogSchema.meta({
      description: 'Supported network configurations.',
    }).exactOptional(),
    softwareCatalog: ProvidedSoftwareCatalogSchema.meta({
      description: 'The software test environment provided by TestExecutionService.',
    }).exactOptional(),
  })
  .meta({ description: 'A description of a test environment.' })

export type TestEnvironmentCatalog = z.infer<typeof TestEnvironmentCatalogSchema>

export const TestSetupSchema = z
  .object({
    account: AccountSchema.meta({
      description: 'The device will be logged in on this account for the duration of the test.',
    }).exactOptional(),
    additionalApks: z
      .array(ApkSchema)
      .meta({
        description:
          'APKs to install in addition to those being directly tested. Currently capped at 100.',
      })
      .exactOptional(),
    directoriesToPull: z
      .array(z.string())
      .meta({
        description:
          'List of directories on the device to upload to GCS at the end of the test; they must be absolute paths under /sdcard, /storage or /data/local/tmp. Path names are restricted to characters a-z A-Z 0-9 _ - . + and / Note: The paths /sdcard and /data will be made available and treated as implicit path substitutions. E.g. if /sdcard on a particular device does not map to external storage, the system will replace it with the external storage path prefix for that device.',
      })
      .exactOptional(),
    dontAutograntPermissions: z
      .boolean()
      .meta({
        description: 'Whether to prevent all runtime permissions to be granted at app install',
      })
      .exactOptional(),
    environmentVariables: z
      .array(EnvironmentVariableSchema)
      .meta({
        description:
          'Environment variables to set for the test (only applicable for instrumentation tests).',
      })
      .exactOptional(),
    filesToPush: z
      .array(DeviceFileSchema)
      .meta({ description: 'List of files to push to the device before starting the test.' })
      .exactOptional(),
    networkProfile: z
      .string()
      .meta({
        description:
          'The network traffic profile used for running the test. Available network profiles can be queried by using the NETWORK_CONFIGURATION environment type when calling TestEnvironmentDiscoveryService.GetTestEnvironmentCatalog.',
      })
      .exactOptional(),
    systrace: SystraceSetupSchema.meta({
      description:
        'Systrace configuration for the run. Deprecated: Systrace used Python 2 which was sunsetted on 2020-01-01. Systrace is no longer supported in the Cloud Testing API, and no Systrace file will be provided in the results.',
    }).exactOptional(),
  })
  .meta({
    description: 'A description of how to set up the Android device prior to running the test.',
  })

export type TestSetup = z.infer<typeof TestSetupSchema>

export const TestSpecificationSchema = z
  .object({
    androidInstrumentationTest: AndroidInstrumentationTestSchema.meta({
      description: 'An Android instrumentation test.',
    }).exactOptional(),
    androidRoboTest: AndroidRoboTestSchema.meta({
      description: 'An Android robo test.',
    }).exactOptional(),
    androidTestLoop: AndroidTestLoopSchema.meta({
      description: 'An Android Application with a Test Loop.',
    }).exactOptional(),
    disablePerformanceMetrics: z
      .boolean()
      .meta({ description: 'Disables performance metrics recording. May reduce test latency.' })
      .exactOptional(),
    disableVideoRecording: z
      .boolean()
      .meta({ description: 'Disables video recording. May reduce test latency.' })
      .exactOptional(),
    iosTestLoop: IosTestLoopSchema.meta({
      description: 'An iOS application with a test loop.',
    }).exactOptional(),
    iosTestSetup: IosTestSetupSchema.meta({
      description: 'Test setup requirements for iOS.',
    }).exactOptional(),
    iosXcTest: IosXcTestSchema.meta({
      description: 'An iOS XCTest, via an .xctestrun file.',
    }).exactOptional(),
    testSetup: TestSetupSchema.meta({
      description: 'Test setup requirements for Android e.g. files to install, bootstrap scripts.',
    }).exactOptional(),
    testTimeout: z
      .string()
      .meta({
        description:
          'Max time a test execution is allowed to run before it is automatically cancelled. The default value is 5 min.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A description of how to run the test.' })

export type TestSpecification = z.infer<typeof TestSpecificationSchema>

export const ToolResultsStepSchema = z
  .object({
    executionId: z
      .string()
      .meta({ description: 'Output only. A tool results execution ID.' })
      .exactOptional(),
    historyId: z
      .string()
      .meta({ description: 'Output only. A tool results history ID.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. The cloud project that owns the tool results step.' })
      .exactOptional(),
    stepId: z
      .string()
      .meta({ description: 'Output only. A tool results step ID.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a tool results step resource. This has the results of a TestExecution.',
  })

export type ToolResultsStep = z.infer<typeof ToolResultsStepSchema>

export const TestExecutionSchema = z
  .object({
    environment: EnvironmentSchema.meta({
      description: 'Output only. How the host machine(s) are configured.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. Unique id set by the service.' })
      .exactOptional(),
    matrixId: z
      .string()
      .meta({ description: 'Output only. Id of the containing TestMatrix.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. The cloud project that owns the test execution.' })
      .exactOptional(),
    shard: ShardSchema.meta({
      description: 'Output only. Details about the shard.',
    }).exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Indicates the current progress of the test execution (e.g., FINISHED).',
      })
      .exactOptional(),
    testDetails: TestDetailsSchema.meta({
      description: 'Output only. Additional details about the running test.',
    }).exactOptional(),
    testSpecification: TestSpecificationSchema.meta({
      description: 'Output only. How to run the test.',
    }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Output only. The time this test execution was initially created.' })
      .exactOptional(),
    toolResultsStep: ToolResultsStepSchema.meta({
      description: 'Output only. Where the results for this execution are written.',
    }).exactOptional(),
  })
  .meta({ description: 'A single test executed in a single environment.' })

export type TestExecution = z.infer<typeof TestExecutionSchema>

export const TestMatrixSchema = z
  .object({
    clientInfo: ClientInfoSchema.meta({
      description: 'Information about the client which invoked the test.',
    }).exactOptional(),
    environmentMatrix: EnvironmentMatrixSchema.meta({
      description: 'Required. The devices the tests are being executed on.',
    }).exactOptional(),
    failFast: z
      .boolean()
      .meta({
        description:
          'If true, only a single attempt at most will be made to run each execution/shard in the matrix. Flaky test attempts are not affected. Normally, 2 or more attempts are made if a potential infrastructure issue is detected. This feature is for latency sensitive workloads. The incidence of execution failures may be significantly greater for fail-fast matrices and support is more limited because of that expectation.',
      })
      .exactOptional(),
    flakyTestAttempts: z
      .int32()
      .meta({
        description:
          'The number of times a TestExecution should be re-attempted if one or more of its test cases fail for any reason. The maximum number of reruns allowed is 10. Default is 0, which implies no reruns.',
      })
      .exactOptional(),
    invalidMatrixDetails: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Describes why the matrix is considered invalid. Only useful for matrices in the INVALID state.',
      })
      .exactOptional(),
    outcomeSummary: z
      .enum(['OUTCOME_SUMMARY_UNSPECIFIED', 'SUCCESS', 'FAILURE', 'INCONCLUSIVE', 'SKIPPED'])
      .meta({
        description:
          'Output Only. The overall outcome of the test. Only set when the test matrix state is FINISHED.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The cloud project that owns the test matrix.' })
      .exactOptional(),
    resultStorage: ResultStorageSchema.meta({
      description: 'Required. Where the results for the matrix are written.',
    }).exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'Output only. Indicates the current progress of the test matrix.' })
      .exactOptional(),
    testExecutions: z
      .array(TestExecutionSchema)
      .meta({
        description:
          'Output only. The list of test executions that the service creates for this matrix.',
      })
      .exactOptional(),
    testMatrixId: z
      .string()
      .meta({ description: 'Output only. Unique id set by the service.' })
      .exactOptional(),
    testSpecification: TestSpecificationSchema.meta({
      description: 'Required. How to run the test.',
    }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Output only. The time this test matrix was initially created.' })
      .exactOptional(),
  })
  .meta({
    description:
      'TestMatrix captures all details about a test. It contains the environment configuration, test specification, test executions and overall state and outcome.',
  })

export type TestMatrix = z.infer<typeof TestMatrixSchema>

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
  json: FileReferenceSchema,
  response: GetApkDetailsResponseSchema,
})

export const postV1ProjectsProjectIdTestMatricesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    requestId: z.string().exactOptional(),
  }),
  json: TestMatrixSchema,
  response: TestMatrixSchema,
})

export const getV1ProjectsProjectIdTestMatricesTestMatrixIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), testMatrixId: z.string() }),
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
  response: TestMatrixSchema,
})

export const postV1ProjectsProjectIdTestMatricesTestMatrixIdCancelHandler = defineHandler({
  param: z.object({ projectId: z.string(), testMatrixId: z.string() }),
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
  response: CancelTestMatrixResponseSchema,
})

export const getV1TestEnvironmentCatalogEnvironmentTypeHandler = defineHandler({
  param: z.object({
    environmentType: z.enum([
      'ENVIRONMENT_TYPE_UNSPECIFIED',
      'ANDROID',
      'IOS',
      'NETWORK_CONFIGURATION',
      'PROVIDED_SOFTWARE',
      'DEVICE_IP_BLOCKS',
    ]),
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
    projectId: z.string().exactOptional(),
  }),
  response: TestEnvironmentCatalogSchema,
})
