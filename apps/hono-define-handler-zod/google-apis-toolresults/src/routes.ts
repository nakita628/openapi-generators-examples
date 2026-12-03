import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StackTraceSchema = z
  .object({
    exception: z
      .string()
      .meta({ description: 'The stack trace message. Required' })
      .exactOptional(),
  })
  .meta({ description: 'A stacktrace.' })

export type StackTrace = z.infer<typeof StackTraceSchema>

export const ANRSchema = z
  .object({
    stackTrace: StackTraceSchema.meta({
      description: 'The stack trace of the ANR crash. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional details for an ANR crash.' })

export type ANR = z.infer<typeof ANRSchema>

export const AndroidAppInfoSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the app. Optional' }).exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the app. Required.' })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({ description: 'The internal version code of the app. Optional.' })
      .exactOptional(),
    versionName: z
      .string()
      .meta({ description: 'The version name of the app. Optional.' })
      .exactOptional(),
  })
  .meta({ description: 'Android app information.' })

export type AndroidAppInfo = z.infer<typeof AndroidAppInfoSchema>

export const AndroidInstrumentationTestSchema = z
  .object({
    testPackageId: z
      .string()
      .meta({ description: 'The java package for the test to be executed. Required' })
      .exactOptional(),
    testRunnerClass: z
      .string()
      .meta({ description: 'The InstrumentationTestRunner class. Required' })
      .exactOptional(),
    testTargets: z
      .array(z.string())
      .meta({
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      })
      .exactOptional(),
    useOrchestrator: z
      .boolean()
      .meta({
        description:
          'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
  })

export type AndroidInstrumentationTest = z.infer<typeof AndroidInstrumentationTestSchema>

export const AndroidRoboTestSchema = z
  .object({
    appInitialActivity: z
      .string()
      .meta({ description: 'The initial activity that should be used to start the app. Optional' })
      .exactOptional(),
    bootstrapPackageId: z
      .string()
      .meta({ description: 'The java package for the bootstrap. Optional' })
      .exactOptional(),
    bootstrapRunnerClass: z
      .string()
      .meta({ description: 'The runner class for the bootstrap. Optional' })
      .exactOptional(),
    maxDepth: z
      .int32()
      .meta({ description: 'The max depth of the traversal stack Robo can explore. Optional' })
      .exactOptional(),
    maxSteps: z
      .int32()
      .meta({
        description:
          'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
  })

export type AndroidRoboTest = z.infer<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = z
  .object({})
  .meta({
    description:
      'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
  })

export type AndroidTestLoop = z.infer<typeof AndroidTestLoopSchema>

export const DurationSchema = z
  .object({
    nanos: z
      .int32()
      .meta({
        description:
          'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
      })
      .exactOptional(),
    seconds: z
      .string()
      .meta({
        description:
          'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
      })
      .exactOptional(),
  })
  .meta({
    description:
      ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
  })

export type Duration = z.infer<typeof DurationSchema>

export const AndroidTestSchema = z
  .object({
    androidAppInfo: AndroidAppInfoSchema.meta({
      description: 'Information about the application under test.',
    }).exactOptional(),
    androidInstrumentationTest: AndroidInstrumentationTestSchema.meta({
      description: 'An Android instrumentation test.',
    }).exactOptional(),
    androidRoboTest: AndroidRoboTestSchema.meta({
      description: 'An Android robo test.',
    }).exactOptional(),
    androidTestLoop: AndroidTestLoopSchema.meta({
      description: 'An Android test loop.',
    }).exactOptional(),
    testTimeout: DurationSchema.meta({
      description: 'Max time a test is allowed to run before it is automatically cancelled.',
    }).exactOptional(),
  })
  .meta({ description: 'An Android mobile test specification.' })

export type AndroidTest = z.infer<typeof AndroidTestSchema>

export const AnySchema = z
  .object({
    typeUrl: z
      .string()
      .meta({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
  })

export type Any = z.infer<typeof AnySchema>

export const AppStartTimeSchema = z.object({
  fullyDrawnTime: DurationSchema.meta({
    description:
      'Optional. The time from app start to reaching the developer-reported "fully drawn" time. This is only stored if the app includes a call to Activity.reportFullyDrawn(). See https://developer.android.com/topic/performance/launch-time.html#time-full',
  }).exactOptional(),
  initialDisplayTime: DurationSchema.meta({
    description:
      'The time from app start to the first displayed activity being drawn, as reported in Logcat. See https://developer.android.com/topic/performance/launch-time.html#time-initial',
  }).exactOptional(),
})

export type AppStartTime = z.infer<typeof AppStartTimeSchema>

export const AvailableDeepLinksSchema = z
  .object({})
  .meta({ description: 'A suggestion to use deep links for a Robo run.' })

export type AvailableDeepLinks = z.infer<typeof AvailableDeepLinksSchema>

export const BasicPerfSampleSeriesSchema = z
  .object({
    perfMetricType: z
      .enum(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics'])
      .exactOptional(),
    perfUnit: z
      .enum([
        'perfUnitUnspecified',
        'kibibyte',
        'percent',
        'bytesPerSecond',
        'framesPerSecond',
        'byte',
      ])
      .exactOptional(),
    sampleSeriesLabel: z
      .enum([
        'sampleSeriesTypeUnspecified',
        'memoryRssPrivate',
        'memoryRssShared',
        'memoryRssTotal',
        'memoryTotal',
        'cpuUser',
        'cpuKernel',
        'cpuTotal',
        'ntBytesTransferred',
        'ntBytesReceived',
        'networkSent',
        'networkReceived',
        'graphicsFrameRate',
      ])
      .exactOptional(),
  })
  .meta({
    description: 'Encapsulates the metadata for basic sample series represented by a line chart',
  })

export type BasicPerfSampleSeries = z.infer<typeof BasicPerfSampleSeriesSchema>

export const TimestampSchema = z
  .object({
    nanos: z
      .int32()
      .meta({
        description:
          'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
      })
      .exactOptional(),
    seconds: z
      .string()
      .meta({
        description:
          'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
  })

export type Timestamp = z.infer<typeof TimestampSchema>

export const PerfSampleSchema = z
  .object({
    sampleTime: TimestampSchema.meta({ description: 'Timestamp of collection.' }).exactOptional(),
    value: z.number().meta({ description: 'Value observed' }).exactOptional(),
  })
  .meta({ description: 'Resource representing a single performance measure or data point' })

export type PerfSample = z.infer<typeof PerfSampleSchema>

export const BatchCreatePerfSamplesRequestSchema = z
  .object({
    perfSamples: z
      .array(PerfSampleSchema)
      .meta({
        description: 'The set of PerfSamples to create should not include existing timestamps',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
  })

export type BatchCreatePerfSamplesRequest = z.infer<typeof BatchCreatePerfSamplesRequestSchema>

export const BatchCreatePerfSamplesResponseSchema = z.object({
  perfSamples: z.array(PerfSampleSchema).exactOptional(),
})

export type BatchCreatePerfSamplesResponse = z.infer<typeof BatchCreatePerfSamplesResponseSchema>

export const BlankScreenSchema = z
  .object({
    screenId: z.string().meta({ description: 'The screen id of the element' }).exactOptional(),
  })
  .meta({
    description:
      'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
  })

export type BlankScreen = z.infer<typeof BlankScreenSchema>

export const CPUInfoSchema = z.object({
  cpuProcessor: z
    .string()
    .meta({
      description: "description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'",
    })
    .exactOptional(),
  cpuSpeedInGhz: z.float32().meta({ description: 'the CPU clock speed in GHz' }).exactOptional(),
  numberOfCores: z.int32().meta({ description: 'the number of CPU cores' }).exactOptional(),
})

export type CPUInfo = z.infer<typeof CPUInfoSchema>

export const CrashDialogErrorSchema = z
  .object({
    crashPackage: z
      .string()
      .meta({ description: 'The name of the package that caused the dialog.' })
      .exactOptional(),
  })
  .meta({ description: 'Crash dialog was detected during the test execution' })

export type CrashDialogError = z.infer<typeof CrashDialogErrorSchema>

export const DetectedAppSplashScreenSchema = z
  .object({})
  .meta({
    description:
      'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
  })

export type DetectedAppSplashScreen = z.infer<typeof DetectedAppSplashScreenSchema>

export const DeviceOutOfMemorySchema = z
  .object({})
  .meta({ description: 'A warning that device ran out of memory' })

export type DeviceOutOfMemory = z.infer<typeof DeviceOutOfMemorySchema>

export const EncounteredLoginScreenSchema = z
  .object({
    distinctScreens: z
      .int32()
      .meta({ description: 'Number of encountered distinct login screens.' })
      .exactOptional(),
    screenIds: z
      .array(z.string())
      .meta({ description: 'Subset of login screens.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional details about encountered login screens.' })

export type EncounteredLoginScreen = z.infer<typeof EncounteredLoginScreenSchema>

export const EncounteredNonAndroidUiWidgetScreenSchema = z
  .object({
    distinctScreens: z
      .int32()
      .meta({ description: 'Number of encountered distinct screens with non Android UI widgets.' })
      .exactOptional(),
    screenIds: z
      .array(z.string())
      .meta({ description: 'Subset of screens which contain non Android UI widgets.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional details about encountered screens with elements that are not Android UI widgets.',
  })

export type EncounteredNonAndroidUiWidgetScreen = z.infer<
  typeof EncounteredNonAndroidUiWidgetScreenSchema
>

export const EnvironmentDimensionValueEntrySchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type EnvironmentDimensionValueEntry = z.infer<typeof EnvironmentDimensionValueEntrySchema>

export const FailureDetailSchema = z
  .object({
    crashed: z
      .boolean()
      .meta({
        description: 'If the failure was severe because the system (app) under test crashed.',
      })
      .exactOptional(),
    deviceOutOfMemory: z
      .boolean()
      .meta({
        description: 'If the device ran out of memory during a test, causing the test to crash.',
      })
      .exactOptional(),
    failedRoboscript: z
      .boolean()
      .meta({
        description:
          'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
      })
      .exactOptional(),
    notInstalled: z
      .boolean()
      .meta({
        description:
          'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
      })
      .exactOptional(),
    otherNativeCrash: z
      .boolean()
      .meta({ description: 'If a native process (including any other than the app) crashed.' })
      .exactOptional(),
    timedOut: z
      .boolean()
      .meta({ description: 'If the test overran some time limit, and that is why it failed.' })
      .exactOptional(),
    unableToCrawl: z
      .boolean()
      .meta({
        description:
          'If the robo was unable to crawl the app; perhaps because the app did not start.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for an outcome with a FAILURE outcome summary.' })

export type FailureDetail = z.infer<typeof FailureDetailSchema>

export const InconclusiveDetailSchema = z
  .object({
    abortedByUser: z
      .boolean()
      .meta({
        description:
          'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
      })
      .exactOptional(),
    hasErrorLogs: z
      .boolean()
      .meta({
        description:
          'If results are being provided to the user in certain cases of infrastructure failures',
      })
      .exactOptional(),
    infrastructureFailure: z
      .boolean()
      .meta({
        description:
          'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for an outcome with an INCONCLUSIVE outcome summary.' })

export type InconclusiveDetail = z.infer<typeof InconclusiveDetailSchema>

export const SkippedDetailSchema = z
  .object({
    incompatibleAppVersion: z
      .boolean()
      .meta({ description: "If the App doesn't support the specific API level." })
      .exactOptional(),
    incompatibleArchitecture: z
      .boolean()
      .meta({
        description: "If the App doesn't run on the specific architecture, for example, x86.",
      })
      .exactOptional(),
    incompatibleDevice: z
      .boolean()
      .meta({
        description: "If the requested OS version doesn't run on the specific device model.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for an outcome with a SKIPPED outcome summary.' })

export type SkippedDetail = z.infer<typeof SkippedDetailSchema>

export const SuccessDetailSchema = z
  .object({
    otherNativeCrash: z
      .boolean()
      .meta({ description: 'If a native process other than the app crashed.' })
      .exactOptional(),
  })
  .meta({ description: 'Details for an outcome with a SUCCESS outcome summary. LINT.IfChange' })

export type SuccessDetail = z.infer<typeof SuccessDetailSchema>

export const OutcomeSchema = z
  .object({
    failureDetail: FailureDetailSchema.meta({
      description:
        'More information about a FAILURE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not FAILURE. Optional',
    }).exactOptional(),
    inconclusiveDetail: InconclusiveDetailSchema.meta({
      description:
        'More information about an INCONCLUSIVE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not INCONCLUSIVE. Optional',
    }).exactOptional(),
    skippedDetail: SkippedDetailSchema.meta({
      description:
        'More information about a SKIPPED outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SKIPPED. Optional',
    }).exactOptional(),
    successDetail: SuccessDetailSchema.meta({
      description:
        'More information about a SUCCESS outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SUCCESS. Optional',
    }).exactOptional(),
    summary: z
      .enum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'])
      .meta({ description: 'The simplest way to interpret a result. Required' })
      .exactOptional(),
  })
  .meta({ description: 'Interprets a result so that humans and machines can act on it.' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const FileReferenceSchema = z
  .object({
    fileUri: z
      .string()
      .meta({
        description:
          'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a file.' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const TestSuiteOverviewSchema = z
  .object({
    elapsedTime: DurationSchema.meta({
      description: 'Elapsed time of test suite.',
    }).exactOptional(),
    errorCount: z
      .int32()
      .meta({
        description:
          'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      })
      .exactOptional(),
    failureCount: z
      .int32()
      .meta({
        description:
          'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
      })
      .exactOptional(),
    flakyCount: z
      .int32()
      .meta({
        description:
          'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the test suite. - In create/response: always set - In update request: never',
      })
      .exactOptional(),
    skippedCount: z
      .int32()
      .meta({
        description:
          'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({
        description:
          'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      })
      .exactOptional(),
    xmlSource: FileReferenceSchema.meta({
      description:
        'If this test suite was parsed from XML, this is the URI where the original XML file is stored. Note: Multiple test suites can share the same xml_source Returns INVALID_ARGUMENT if the uri format is not supported. - In create/response: optional - In update request: never',
    }).exactOptional(),
  })
  .meta({
    description:
      'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
  })

export type TestSuiteOverview = z.infer<typeof TestSuiteOverviewSchema>

export const MergedResultSchema = z
  .object({
    outcome: OutcomeSchema.meta({ description: 'Outcome of the resource' }).exactOptional(),
    state: z
      .enum(['unknownState', 'pending', 'inProgress', 'complete'])
      .meta({ description: 'State of the resource' })
      .exactOptional(),
    testSuiteOverviews: z
      .array(TestSuiteOverviewSchema)
      .meta({
        description:
          'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
  })

export type MergedResult = z.infer<typeof MergedResultSchema>

export const ResultsStorageSchema = z
  .object({
    resultsStoragePath: FileReferenceSchema.meta({
      description: 'The root directory for test results.',
    }).exactOptional(),
    xunitXmlFile: FileReferenceSchema.meta({
      description: 'The path to the Xunit XML file.',
    }).exactOptional(),
  })
  .meta({ description: 'The storage for test results.' })

export type ResultsStorage = z.infer<typeof ResultsStorageSchema>

export const StepSummarySchema = z
  .object({})
  .meta({ description: 'Lightweight summary of a step within this execution.' })

export type StepSummary = z.infer<typeof StepSummarySchema>

export const ShardSummarySchema = z
  .object({
    runs: z
      .array(StepSummarySchema)
      .meta({
        description:
          'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
      })
      .exactOptional(),
    shardResult: MergedResultSchema.meta({
      description: 'Merged result of the shard.',
    }).exactOptional(),
  })
  .meta({ description: 'Result summary for a shard in an environment.' })

export type ShardSummary = z.infer<typeof ShardSummarySchema>

export const EnvironmentSchema = z
  .object({
    completionTime: TimestampSchema.meta({
      description:
        'Output only. The time when the Environment status was set to complete. This value will be set automatically when state transitions to COMPLETE.',
    }).exactOptional(),
    creationTime: TimestampSchema.meta({
      description: 'Output only. The time when the Environment was created.',
    }).exactOptional(),
    dimensionValue: z
      .array(EnvironmentDimensionValueEntrySchema)
      .meta({
        description:
          'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
      })
      .exactOptional(),
    environmentId: z
      .string()
      .meta({ description: 'Output only. An Environment id.' })
      .exactOptional(),
    environmentResult: MergedResultSchema.meta({
      description: 'Merged result of the environment.',
    }).exactOptional(),
    executionId: z.string().meta({ description: 'Output only. An Execution id.' }).exactOptional(),
    historyId: z.string().meta({ description: 'Output only. A History id.' }).exactOptional(),
    projectId: z.string().meta({ description: 'Output only. A Project id.' }).exactOptional(),
    resultsStorage: ResultsStorageSchema.meta({
      description: 'The location where output files are stored in the user bucket.',
    }).exactOptional(),
    shardSummaries: z
      .array(ShardSummarySchema)
      .meta({
        description:
          'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const MatrixDimensionDefinitionSchema = z
  .object({})
  .meta({ description: 'One dimension of the matrix of different runs of a step.' })

export type MatrixDimensionDefinition = z.infer<typeof MatrixDimensionDefinitionSchema>

export const IosAppInfoSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the app. Required' }).exactOptional(),
  })
  .meta({ description: 'iOS app information' })

export type IosAppInfo = z.infer<typeof IosAppInfoSchema>

export const IosRoboTestSchema = z
  .object({})
  .meta({ description: 'A Robo test for an iOS application.' })

export type IosRoboTest = z.infer<typeof IosRoboTestSchema>

export const IosTestLoopSchema = z
  .object({ bundleId: z.string().meta({ description: 'Bundle ID of the app.' }).exactOptional() })
  .meta({ description: 'A game loop test of an iOS application.' })

export type IosTestLoop = z.infer<typeof IosTestLoopSchema>

export const IosXcTestSchema = z
  .object({
    bundleId: z.string().meta({ description: 'Bundle ID of the app.' }).exactOptional(),
    xcodeVersion: z
      .string()
      .meta({ description: 'Xcode version that the test was run with.' })
      .exactOptional(),
  })
  .meta({ description: 'A test of an iOS application that uses the XCTest framework.' })

export type IosXcTest = z.infer<typeof IosXcTestSchema>

export const IosTestSchema = z
  .object({
    iosAppInfo: IosAppInfoSchema.meta({
      description: 'Information about the application under test.',
    }).exactOptional(),
    iosRoboTest: IosRoboTestSchema.meta({ description: 'An iOS Robo test.' }).exactOptional(),
    iosTestLoop: IosTestLoopSchema.meta({ description: 'An iOS test loop.' }).exactOptional(),
    iosXcTest: IosXcTestSchema.meta({ description: 'An iOS XCTest.' }).exactOptional(),
    testTimeout: DurationSchema.meta({
      description: 'Max time a test is allowed to run before it is automatically cancelled.',
    }).exactOptional(),
  })
  .meta({ description: 'A iOS mobile test specification' })

export type IosTest = z.infer<typeof IosTestSchema>

export const SpecificationSchema = z
  .object({
    androidTest: AndroidTestSchema.meta({
      description: 'An Android mobile test execution specification.',
    }).exactOptional(),
    iosTest: IosTestSchema.meta({
      description: 'An iOS mobile test execution specification.',
    }).exactOptional(),
  })
  .meta({ description: 'The details about how to run the execution.' })

export type Specification = z.infer<typeof SpecificationSchema>

export const ExecutionSchema = z
  .object({
    completionTime: TimestampSchema.meta({
      description:
        'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
    }).exactOptional(),
    creationTime: TimestampSchema.meta({
      description:
        'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
    }).exactOptional(),
    dimensionDefinitions: z
      .array(MatrixDimensionDefinitionSchema)
      .meta({
        description:
          'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
      })
      .exactOptional(),
    executionId: z
      .string()
      .meta({
        description:
          'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
      })
      .exactOptional(),
    outcome: OutcomeSchema.meta({
      description:
        'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
    }).exactOptional(),
    specification: SpecificationSchema.meta({
      description:
        'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
    }).exactOptional(),
    state: z
      .enum(['unknownState', 'pending', 'inProgress', 'complete'])
      .meta({
        description:
          'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
      })
      .exactOptional(),
    testExecutionMatrixId: z
      .string()
      .meta({
        description:
          'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
  })

export type Execution = z.infer<typeof ExecutionSchema>

export const FailedToInstallSchema = z
  .object({})
  .meta({ description: 'Failed to install the APK.' })

export type FailedToInstall = z.infer<typeof FailedToInstallSchema>

export const FatalExceptionSchema = z
  .object({
    stackTrace: StackTraceSchema.meta({
      description: 'The stack trace of the fatal exception. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional details for a fatal exception.' })

export type FatalException = z.infer<typeof FatalExceptionSchema>

export const GraphicsStatsBucketSchema = z.object({
  frameCount: z.string().meta({ description: 'Number of frames in the bucket.' }).exactOptional(),
  renderMillis: z
    .string()
    .meta({ description: 'Lower bound of render time in milliseconds.' })
    .exactOptional(),
})

export type GraphicsStatsBucket = z.infer<typeof GraphicsStatsBucketSchema>

export const GraphicsStatsSchema = z
  .object({
    buckets: z
      .array(GraphicsStatsBucketSchema)
      .meta({
        description:
          'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
      })
      .exactOptional(),
    highInputLatencyCount: z
      .string()
      .meta({ description: 'Total "high input latency" events.' })
      .exactOptional(),
    jankyFrames: z
      .string()
      .meta({ description: 'Total frames with slow render time. Should be <= total_frames.' })
      .exactOptional(),
    missedVsyncCount: z
      .string()
      .meta({ description: 'Total "missed vsync" events.' })
      .exactOptional(),
    p50Millis: z
      .string()
      .meta({ description: '50th percentile frame render time in milliseconds.' })
      .exactOptional(),
    p90Millis: z
      .string()
      .meta({ description: '90th percentile frame render time in milliseconds.' })
      .exactOptional(),
    p95Millis: z
      .string()
      .meta({ description: '95th percentile frame render time in milliseconds.' })
      .exactOptional(),
    p99Millis: z
      .string()
      .meta({ description: '99th percentile frame render time in milliseconds.' })
      .exactOptional(),
    slowBitmapUploadCount: z
      .string()
      .meta({ description: 'Total "slow bitmap upload" events.' })
      .exactOptional(),
    slowDrawCount: z.string().meta({ description: 'Total "slow draw" events.' }).exactOptional(),
    slowUiThreadCount: z
      .string()
      .meta({ description: 'Total "slow UI thread" events.' })
      .exactOptional(),
    totalFrames: z
      .string()
      .meta({ description: 'Total frames rendered by package.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
  })

export type GraphicsStats = z.infer<typeof GraphicsStatsSchema>

export const HistorySchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
      })
      .exactOptional(),
    historyId: z
      .string()
      .meta({
        description:
          'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
      })
      .exactOptional(),
    testPlatform: z
      .enum(['unknownPlatform', 'android', 'ios'])
      .meta({
        description:
          'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
  })

export type History = z.infer<typeof HistorySchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const TestCaseReferenceSchema = z
  .object({
    className: z.string().meta({ description: 'The name of the class.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the test case. Required.' }).exactOptional(),
    testSuiteName: z
      .string()
      .meta({ description: 'The name of the test suite to which this test case belongs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
  })

export type TestCaseReference = z.infer<typeof TestCaseReferenceSchema>

export const ToolOutputReferenceSchema = z
  .object({
    creationTime: TimestampSchema.meta({
      description:
        'The creation time of the file. - In response: present if set by create/update request - In create/update request: optional',
    }).exactOptional(),
    output: FileReferenceSchema.meta({
      description:
        'A FileReference to an output file. - In response: always set - In create/update request: always set',
    }).exactOptional(),
    testCase: TestCaseReferenceSchema.meta({
      description:
        'The test case to which this output file belongs. - In response: present if set by create/update request - In create/update request: optional',
    }).exactOptional(),
  })
  .meta({ description: 'A reference to a ToolExecution output file.' })

export type ToolOutputReference = z.infer<typeof ToolOutputReferenceSchema>

export const ThumbnailSchema = z
  .object({
    contentType: z
      .string()
      .meta({ description: 'The thumbnail\'s content type, i.e. "image/png". Always set.' })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
      })
      .exactOptional(),
    heightPx: z
      .int32()
      .meta({ description: 'The height of the thumbnail, in pixels. Always set.' })
      .exactOptional(),
    widthPx: z
      .int32()
      .meta({ description: 'The width of the thumbnail, in pixels. Always set.' })
      .exactOptional(),
  })
  .meta({ description: 'A single thumbnail, with its size and format.' })

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const ImageSchema = z
  .object({
    error: StatusSchema.meta({
      description: 'An error explaining why the thumbnail could not be rendered.',
    }).exactOptional(),
    sourceImage: ToolOutputReferenceSchema.meta({
      description:
        'A reference to the full-size, original image. This is the same as the tool_outputs entry for the image under its Step. Always set.',
    }).exactOptional(),
    stepId: z
      .string()
      .meta({ description: 'The step to which the image is attached. Always set.' })
      .exactOptional(),
    thumbnail: ThumbnailSchema.meta({ description: 'The thumbnail.' }).exactOptional(),
  })
  .meta({ description: 'An image, with a link to the main image and a thumbnail.' })

export type Image = z.infer<typeof ImageSchema>

export const InAppPurchasesFoundSchema = z
  .object({
    inAppPurchasesFlowsExplored: z
      .int32()
      .meta({
        description:
          'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
      })
      .exactOptional(),
    inAppPurchasesFlowsStarted: z
      .int32()
      .meta({ description: 'The total number of in-app purchases flows started.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional details of in-app purchases encountered during the crawl.' })

export type InAppPurchasesFound = z.infer<typeof InAppPurchasesFoundSchema>

export const IndividualOutcomeSchema = z
  .object({
    multistepNumber: z
      .int32()
      .meta({
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      })
      .exactOptional(),
    outcomeSummary: z
      .enum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'])
      .exactOptional(),
    runDuration: DurationSchema.meta({
      description: 'How long it took for this step to run.',
    }).exactOptional(),
    stepId: z.string().exactOptional(),
  })
  .meta({
    description:
      'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
  })

export type IndividualOutcome = z.infer<typeof IndividualOutcomeSchema>

export const InsufficientCoverageSchema = z
  .object({})
  .meta({
    description: 'A warning that Robo did not crawl potentially important parts of the app.',
  })

export type InsufficientCoverage = z.infer<typeof InsufficientCoverageSchema>

export const IosAppCrashedSchema = z
  .object({
    stackTrace: StackTraceSchema.meta({
      description: 'The stack trace, if one is available. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional details for an iOS app crash.' })

export type IosAppCrashed = z.infer<typeof IosAppCrashedSchema>

export const LauncherActivityNotFoundSchema = z
  .object({})
  .meta({ description: 'Failed to find the launcher activity of an app.' })

export type LauncherActivityNotFound = z.infer<typeof LauncherActivityNotFoundSchema>

export const ListEnvironmentsResponseSchema = z
  .object({
    environments: z
      .array(EnvironmentSchema)
      .meta({ description: 'Environments. Always set.' })
      .exactOptional(),
    executionId: z.string().meta({ description: 'A Execution id Always set.' }).exactOptional(),
    historyId: z.string().meta({ description: 'A History id. Always set.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
      })
      .exactOptional(),
    projectId: z.string().meta({ description: 'A Project id. Always set.' }).exactOptional(),
  })
  .meta({ description: 'Response message for EnvironmentService.ListEnvironments.' })

export type ListEnvironmentsResponse = z.infer<typeof ListEnvironmentsResponseSchema>

export const ListExecutionsResponseSchema = z.object({
  executions: z
    .array(ExecutionSchema)
    .meta({ description: 'Executions. Always set.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
    })
    .exactOptional(),
})

export type ListExecutionsResponse = z.infer<typeof ListExecutionsResponseSchema>

export const ListHistoriesResponseSchema = z
  .object({
    histories: z.array(HistorySchema).meta({ description: 'Histories.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for HistoryService.List' })

export type ListHistoriesResponse = z.infer<typeof ListHistoriesResponseSchema>

export const PerfSampleSeriesSchema = z
  .object({
    basicPerfSampleSeries: BasicPerfSampleSeriesSchema.meta({
      description: 'Basic series represented by a line chart',
    }).exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'A tool results execution ID. @OutputOnly' })
      .exactOptional(),
    historyId: z
      .string()
      .meta({ description: 'A tool results history ID. @OutputOnly' })
      .exactOptional(),
    projectId: z.string().meta({ description: 'The cloud project @OutputOnly' }).exactOptional(),
    sampleSeriesId: z
      .string()
      .meta({ description: 'A sample series id @OutputOnly' })
      .exactOptional(),
    stepId: z.string().meta({ description: 'A tool results step ID. @OutputOnly' }).exactOptional(),
  })
  .meta({
    description: 'Resource representing a collection of performance samples (or data points)',
  })

export type PerfSampleSeries = z.infer<typeof PerfSampleSeriesSchema>

export const ListPerfSampleSeriesResponseSchema = z.object({
  perfSampleSeries: z
    .array(PerfSampleSeriesSchema)
    .meta({ description: 'The resulting PerfSampleSeries sorted by id' })
    .exactOptional(),
})

export type ListPerfSampleSeriesResponse = z.infer<typeof ListPerfSampleSeriesResponseSchema>

export const ListPerfSamplesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
    })
    .exactOptional(),
  perfSamples: z.array(PerfSampleSchema).exactOptional(),
})

export type ListPerfSamplesResponse = z.infer<typeof ListPerfSamplesResponseSchema>

export const ScreenSchema = z.object({
  fileReference: z
    .string()
    .meta({ description: 'File reference of the png file. Required.' })
    .exactOptional(),
  locale: z
    .string()
    .meta({ description: 'Locale of the device that the screenshot was taken on. Required.' })
    .exactOptional(),
  model: z
    .string()
    .meta({ description: 'Model of the device that the screenshot was taken on. Required.' })
    .exactOptional(),
  version: z
    .string()
    .meta({ description: 'OS version of the device that the screenshot was taken on. Required.' })
    .exactOptional(),
})

export type Screen = z.infer<typeof ScreenSchema>

export const ScreenshotClusterSchema = z.object({
  activity: z
    .string()
    .meta({ description: 'A string that describes the activity of every screen in the cluster.' })
    .exactOptional(),
  clusterId: z
    .string()
    .meta({ description: 'A unique identifier for the cluster. @OutputOnly' })
    .exactOptional(),
  keyScreen: ScreenSchema.meta({
    description:
      'A singular screen that represents the cluster as a whole. This screen will act as the "cover" of the entire cluster. When users look at the clusters, only the key screen from each cluster will be shown. Which screen is the key screen is determined by the ClusteringAlgorithm',
  }).exactOptional(),
  screens: z.array(ScreenSchema).meta({ description: 'Full list of screens.' }).exactOptional(),
})

export type ScreenshotCluster = z.infer<typeof ScreenshotClusterSchema>

export const ListScreenshotClustersResponseSchema = z.object({
  clusters: z
    .array(ScreenshotClusterSchema)
    .meta({ description: 'The set of clusters associated with an execution Always set' })
    .exactOptional(),
})

export type ListScreenshotClustersResponse = z.infer<typeof ListScreenshotClustersResponseSchema>

export const SafeHtmlProtoSchema = z
  .object({
    privateDoNotAccessOrElseSafeHtmlWrappedValue: z
      .string()
      .meta({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
  })

export type SafeHtmlProto = z.infer<typeof SafeHtmlProtoSchema>

export const RegionProtoSchema = z
  .object({
    heightPx: z.int32().meta({ description: 'The height, in pixels. Always set.' }).exactOptional(),
    leftPx: z
      .int32()
      .meta({ description: 'The left side of the rectangle, in pixels. Always set.' })
      .exactOptional(),
    topPx: z
      .int32()
      .meta({ description: 'The top of the rectangle, in pixels. Always set.' })
      .exactOptional(),
    widthPx: z.int32().meta({ description: 'The width, in pixels. Always set.' }).exactOptional(),
  })
  .meta({ description: 'A rectangular region.' })

export type RegionProto = z.infer<typeof RegionProtoSchema>

export const SuggestionProtoSchema = z.object({
  helpUrl: z
    .string()
    .meta({
      description:
        'Reference to a help center article concerning this type of suggestion. Always set.',
    })
    .exactOptional(),
  longMessage: SafeHtmlProtoSchema.meta({
    description:
      "Message, in the user's language, explaining the suggestion, which may contain markup. Always set.",
  }).exactOptional(),
  priority: z
    .enum(['unknownPriority', 'error', 'warning', 'info'])
    .meta({ description: 'Relative importance of a suggestion. Always set.' })
    .exactOptional(),
  pseudoResourceId: z
    .string()
    .meta({
      description:
        'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
    })
    .exactOptional(),
  region: RegionProtoSchema.meta({
    description: 'Region within the screenshot that is relevant to this suggestion. Optional.',
  }).exactOptional(),
  resourceName: z
    .string()
    .meta({
      description: 'Reference to a view element, identified by its resource name, if it has one.',
    })
    .exactOptional(),
  screenId: z
    .string()
    .meta({
      description:
        'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
    })
    .exactOptional(),
  secondaryPriority: z
    .number()
    .meta({
      description:
        'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
    })
    .exactOptional(),
  shortMessage: SafeHtmlProtoSchema.meta({
    description:
      "Concise message, in the user's language, representing the suggestion, which may contain markup. Always set.",
  }).exactOptional(),
  title: z
    .string()
    .meta({
      description:
        "General title for the suggestion, in the user's language, without markup. Always set.",
    })
    .exactOptional(),
})

export type SuggestionProto = z.infer<typeof SuggestionProtoSchema>

export const SuggestionClusterProtoSchema = z
  .object({
    category: z
      .enum([
        'unknownCategory',
        'contentLabeling',
        'touchTargetSize',
        'lowContrast',
        'implementation',
      ])
      .meta({
        description: 'Category in which these types of suggestions should appear. Always set.',
      })
      .exactOptional(),
    suggestions: z
      .array(SuggestionProtoSchema)
      .meta({
        description:
          'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
  })

export type SuggestionClusterProto = z.infer<typeof SuggestionClusterProtoSchema>

export const ListStepAccessibilityClustersResponseSchema = z
  .object({
    clusters: z
      .array(SuggestionClusterProtoSchema)
      .meta({
        description:
          'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccessibilityService.ListStepAccessibilityClusters.' })

export type ListStepAccessibilityClustersResponse = z.infer<
  typeof ListStepAccessibilityClustersResponseSchema
>

export const ListStepThumbnailsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
      })
      .exactOptional(),
    thumbnails: z
      .array(ImageSchema)
      .meta({
        description:
          'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response containing the thumbnails in a step.' })

export type ListStepThumbnailsResponse = z.infer<typeof ListStepThumbnailsResponseSchema>

export const StepDimensionValueEntrySchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type StepDimensionValueEntry = z.infer<typeof StepDimensionValueEntrySchema>

export const StepLabelsEntrySchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type StepLabelsEntry = z.infer<typeof StepLabelsEntrySchema>

export const PrimaryStepSchema = z
  .object({
    individualOutcome: z
      .array(IndividualOutcomeSchema)
      .meta({ description: 'Step Id and outcome of each individual step.' })
      .exactOptional(),
    rollUp: z
      .enum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'])
      .meta({
        description:
          'Rollup test status of multiple steps that were run with the same configuration as a group.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
  })

export type PrimaryStep = z.infer<typeof PrimaryStepSchema>

export const MultiStepSchema = z
  .object({
    multistepNumber: z
      .int32()
      .meta({
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      })
      .exactOptional(),
    primaryStep: PrimaryStepSchema.meta({
      description: 'Present if it is a primary (original) step.',
    }).exactOptional(),
    primaryStepId: z
      .string()
      .meta({ description: 'Step Id of the primary (original) step, which might be this step.' })
      .exactOptional(),
  })
  .meta({
    description: 'Details when multiple steps are run with the same configuration as a group.',
  })

export type MultiStep = z.infer<typeof MultiStepSchema>

export const TestIssueSchema = z
  .object({
    category: z
      .enum(['unspecifiedCategory', 'common', 'robo'])
      .meta({ description: 'Category of issue. Required.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'A brief human-readable message describing the issue. Required.' })
      .exactOptional(),
    severity: z
      .enum(['unspecifiedSeverity', 'info', 'suggestion', 'warning', 'severe'])
      .meta({ description: 'Severity of issue. Required.' })
      .exactOptional(),
    stackTrace: StackTraceSchema.meta({
      description: 'Deprecated in favor of stack trace fields inside specific warnings.',
    }).exactOptional(),
    type: z
      .enum([
        'unspecifiedType',
        'fatalException',
        'nativeCrash',
        'anr',
        'unusedRoboDirective',
        'compatibleWithOrchestrator',
        'launcherActivityNotFound',
        'startActivityNotFound',
        'incompleteRoboScriptExecution',
        'completeRoboScriptExecution',
        'failedToInstall',
        'availableDeepLinks',
        'nonSdkApiUsageViolation',
        'nonSdkApiUsageReport',
        'encounteredNonAndroidUiWidgetScreen',
        'encounteredLoginScreen',
        'performedGoogleLogin',
        'iosException',
        'iosCrash',
        'performedMonkeyActions',
        'usedRoboDirective',
        'usedRoboIgnoreDirective',
        'insufficientCoverage',
        'inAppPurchases',
        'crashDialogError',
        'uiElementsTooDeep',
        'blankScreen',
        'overlappingUiElements',
        'unityException',
        'deviceOutOfMemory',
        'logcatCollectionError',
        'detectedAppSplashScreen',
      ])
      .meta({ description: 'Type of issue. Required.' })
      .exactOptional(),
    warning: AnySchema.meta({
      description:
        'Warning message with additional details of the issue. Should always be a message from com.google.devtools.toolresults.v1.warnings',
    }).exactOptional(),
  })
  .meta({ description: 'An issue detected occurring during a test execution.' })

export type TestIssue = z.infer<typeof TestIssueSchema>

export const TestTimingSchema = z
  .object({
    testProcessDuration: DurationSchema.meta({
      description:
        'How long it took to run the test process. - In response: present if previously set. - In create/update request: optional',
    }).exactOptional(),
  })
  .meta({ description: 'Testing timing break down to know phases.' })

export type TestTiming = z.infer<typeof TestTimingSchema>

export const ToolExitCodeSchema = z
  .object({
    number: z
      .int32()
      .meta({
        description:
          'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
      })
      .exactOptional(),
  })
  .meta({ description: 'Exit code from a tool execution.' })

export type ToolExitCode = z.infer<typeof ToolExitCodeSchema>

export const ToolExecutionSchema = z
  .object({
    commandLineArguments: z
      .array(z.string())
      .meta({
        description:
          'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
      })
      .exactOptional(),
    exitCode: ToolExitCodeSchema.meta({
      description:
        'Tool execution exit code. This field will be set once the tool has exited. - In response: present if set by create/update request - In create request: optional - In update request: optional, a FAILED_PRECONDITION error will be returned if an exit_code is already set.',
    }).exactOptional(),
    toolLogs: z
      .array(FileReferenceSchema)
      .meta({
        description:
          'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      })
      .exactOptional(),
    toolOutputs: z
      .array(ToolOutputReferenceSchema)
      .meta({
        description:
          'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
  })

export type ToolExecution = z.infer<typeof ToolExecutionSchema>

export const TestExecutionStepSchema = z
  .object({
    testIssues: z
      .array(TestIssueSchema)
      .meta({
        description:
          'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
      })
      .exactOptional(),
    testSuiteOverviews: z
      .array(TestSuiteOverviewSchema)
      .meta({
        description:
          'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
      })
      .exactOptional(),
    testTiming: TestTimingSchema.meta({
      description:
        'The timing break down of the test execution. - In response: present if set by create or update - In create/update request: optional',
    }).exactOptional(),
    toolExecution: ToolExecutionSchema.meta({
      description:
        'Represents the execution of the test runner. The exit code of this tool will be used to determine if the test passed. - In response: always set - In create/update request: optional',
    }).exactOptional(),
  })
  .meta({
    description:
      "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
  })

export type TestExecutionStep = z.infer<typeof TestExecutionStepSchema>

export const ToolExecutionStepSchema = z
  .object({
    toolExecution: ToolExecutionSchema.meta({
      description:
        'A Tool execution. - In response: present if set by create/update request - In create/update request: optional',
    }).exactOptional(),
  })
  .meta({
    description:
      'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
  })

export type ToolExecutionStep = z.infer<typeof ToolExecutionStepSchema>

export const StepSchema = z
  .object({
    completionTime: TimestampSchema.meta({
      description:
        'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
    }).exactOptional(),
    creationTime: TimestampSchema.meta({
      description:
        'The time when the step was created. - In response: always set - In create/update request: never set',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
      })
      .exactOptional(),
    deviceUsageDuration: DurationSchema.meta({
      description:
        "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
    }).exactOptional(),
    dimensionValue: z
      .array(StepDimensionValueEntrySchema)
      .meta({
        description:
          "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
      })
      .exactOptional(),
    hasImages: z
      .boolean()
      .meta({
        description:
          'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
      })
      .exactOptional(),
    labels: z
      .array(StepLabelsEntrySchema)
      .meta({
        description:
          "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
      })
      .exactOptional(),
    multiStep: MultiStepSchema.meta({
      description:
        "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
      })
      .exactOptional(),
    outcome: OutcomeSchema.meta({
      description:
        'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
    }).exactOptional(),
    runDuration: DurationSchema.meta({
      description:
        'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
    }).exactOptional(),
    state: z
      .enum(['unknownState', 'pending', 'inProgress', 'complete'])
      .meta({
        description:
          'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
      })
      .exactOptional(),
    stepId: z
      .string()
      .meta({
        description:
          'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
      })
      .exactOptional(),
    testExecutionStep: TestExecutionStepSchema.meta({
      description: 'An execution of a test runner.',
    }).exactOptional(),
    toolExecutionStep: ToolExecutionStepSchema.meta({
      description: "An execution of a tool (used for steps we don't explicitly support).",
    }).exactOptional(),
  })
  .meta({
    description:
      "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
  })

export type Step = z.infer<typeof StepSchema>

export const ListStepsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
      })
      .exactOptional(),
    steps: z.array(StepSchema).meta({ description: 'Steps.' }).exactOptional(),
  })
  .meta({ description: 'Response message for StepService.List.' })

export type ListStepsResponse = z.infer<typeof ListStepsResponseSchema>

export const TestCaseSchema = z.object({
  elapsedTime: DurationSchema.meta({
    description: 'The elapsed run time of the test case. Required.',
  }).exactOptional(),
  endTime: TimestampSchema.meta({ description: 'The end time of the test case.' }).exactOptional(),
  skippedMessage: z
    .string()
    .meta({ description: 'Why the test case was skipped. Present only for skipped test case' })
    .exactOptional(),
  stackTraces: z
    .array(StackTraceSchema)
    .meta({
      description:
        'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
    })
    .exactOptional(),
  startTime: TimestampSchema.meta({
    description: 'The start time of the test case.',
  }).exactOptional(),
  status: z
    .enum(['passed', 'failed', 'error', 'skipped', 'flaky'])
    .meta({ description: 'The status of the test case. Required.' })
    .exactOptional(),
  testCaseId: z
    .string()
    .meta({ description: 'A unique identifier within a Step for this Test Case.' })
    .exactOptional(),
  testCaseReference: TestCaseReferenceSchema.meta({
    description: 'Test case reference, e.g. name, class name and test suite name. Required.',
  }).exactOptional(),
  toolOutputs: z
    .array(ToolOutputReferenceSchema)
    .meta({
      description:
        'References to opaque files of any format output by the tool execution. @OutputOnly',
    })
    .exactOptional(),
})

export type TestCase = z.infer<typeof TestCaseSchema>

export const ListTestCasesResponseSchema = z
  .object({
    nextPageToken: z.string().exactOptional(),
    testCases: z.array(TestCaseSchema).meta({ description: 'List of test cases.' }).exactOptional(),
  })
  .meta({ description: 'Response message for StepService.ListTestCases.' })

export type ListTestCasesResponse = z.infer<typeof ListTestCasesResponseSchema>

export const LogcatCollectionErrorSchema = z
  .object({})
  .meta({ description: 'A warning that there were issues in logcat collection.' })

export type LogcatCollectionError = z.infer<typeof LogcatCollectionErrorSchema>

export const MemoryInfoSchema = z.object({
  memoryCapInKibibyte: z
    .string()
    .meta({ description: 'Maximum memory that can be allocated to the process in KiB' })
    .exactOptional(),
  memoryTotalInKibibyte: z
    .string()
    .meta({ description: 'Total memory available on the device in KiB' })
    .exactOptional(),
})

export type MemoryInfo = z.infer<typeof MemoryInfoSchema>

export const NativeCrashSchema = z
  .object({
    stackTrace: StackTraceSchema.meta({
      description: 'The stack trace of the native crash. Optional.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional details for a native crash.' })

export type NativeCrash = z.infer<typeof NativeCrashSchema>

export const PendingGoogleUpdateInsightSchema = z
  .object({
    nameOfGoogleLibrary: z
      .string()
      .meta({
        description: 'The name of the Google-provided library with the non-SDK API dependency.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
  })

export type PendingGoogleUpdateInsight = z.infer<typeof PendingGoogleUpdateInsightSchema>

export const UpgradeInsightSchema = z
  .object({
    packageName: z
      .string()
      .meta({ description: 'The name of the package to be upgraded.' })
      .exactOptional(),
    upgradeToVersion: z
      .string()
      .meta({
        description:
          'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
  })

export type UpgradeInsight = z.infer<typeof UpgradeInsightSchema>

export const NonSdkApiInsightSchema = z
  .object({
    exampleTraceMessages: z
      .array(z.string())
      .meta({
        description:
          'Optional sample stack traces, for which this insight applies (there should be at least one).',
      })
      .exactOptional(),
    matcherId: z
      .string()
      .meta({
        description:
          'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
      })
      .exactOptional(),
    pendingGoogleUpdateInsight: PendingGoogleUpdateInsightSchema.meta({
      description:
        'An insight indicating that the hidden API usage originates from a Google-provided library.',
    }).exactOptional(),
    upgradeInsight: UpgradeInsightSchema.meta({
      description:
        'An insight indicating that the hidden API usage originates from the use of a library that needs to be upgraded.',
    }).exactOptional(),
  })
  .meta({ description: 'Non-SDK API insights (to address debugging solutions).' })

export type NonSdkApiInsight = z.infer<typeof NonSdkApiInsightSchema>

export const NonSdkApiSchema = z
  .object({
    apiSignature: z
      .string()
      .meta({ description: 'The signature of the Non-SDK API' })
      .exactOptional(),
    exampleStackTraces: z
      .array(z.string())
      .meta({ description: 'Example stack traces of this API being called.' })
      .exactOptional(),
    insights: z
      .array(NonSdkApiInsightSchema)
      .meta({ description: 'Optional debugging insights for non-SDK API violations.' })
      .exactOptional(),
    invocationCount: z
      .int32()
      .meta({ description: 'The total number of times this API was observed to have been called.' })
      .exactOptional(),
    list: z
      .enum([
        'NONE',
        'WHITE',
        'BLACK',
        'GREY',
        'GREY_MAX_O',
        'GREY_MAX_P',
        'GREY_MAX_Q',
        'GREY_MAX_R',
      ])
      .meta({ description: 'Which list this API appears on' })
      .exactOptional(),
  })
  .meta({
    description:
      'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
  })

export type NonSdkApi = z.infer<typeof NonSdkApiSchema>

export const NonSdkApiUsageViolationSchema = z
  .object({
    apiSignatures: z
      .array(z.string())
      .meta({ description: "Signatures of a subset of those hidden API's." })
      .exactOptional(),
    uniqueApis: z
      .int32()
      .meta({ description: "Total number of unique hidden API's accessed." })
      .exactOptional(),
  })
  .meta({ description: 'Additional details for a non-sdk API usage violation.' })

export type NonSdkApiUsageViolation = z.infer<typeof NonSdkApiUsageViolationSchema>

export const NonSdkApiUsageViolationReportSchema = z
  .object({
    exampleApis: z
      .array(NonSdkApiSchema)
      .meta({ description: 'Examples of the detected API usages.' })
      .exactOptional(),
    minSdkVersion: z
      .int32()
      .meta({ description: 'Minimum API level required for the application to run.' })
      .exactOptional(),
    targetSdkVersion: z
      .int32()
      .meta({ description: 'Specifies the API Level on which the application is designed to run.' })
      .exactOptional(),
    uniqueApis: z
      .int32()
      .meta({ description: "Total number of unique Non-SDK API's accessed." })
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary and examples of non-sdk API usage violations.' })

export type NonSdkApiUsageViolationReport = z.infer<typeof NonSdkApiUsageViolationReportSchema>

export const OverlappingUIElementsSchema = z
  .object({
    resourceName: z
      .array(z.string())
      .meta({ description: 'Resource names of the overlapping screen elements' })
      .exactOptional(),
    screenId: z.string().meta({ description: 'The screen id of the elements' }).exactOptional(),
  })
  .meta({
    description:
      'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
  })

export type OverlappingUIElements = z.infer<typeof OverlappingUIElementsSchema>

export const PerfEnvironmentSchema = z
  .object({
    cpuInfo: CPUInfoSchema.meta({ description: 'CPU related environment info' }).exactOptional(),
    memoryInfo: MemoryInfoSchema.meta({
      description: 'Memory related environment info',
    }).exactOptional(),
  })
  .meta({ description: 'Encapsulates performance environment info' })

export type PerfEnvironment = z.infer<typeof PerfEnvironmentSchema>

export const PerfMetricsSummarySchema = z
  .object({
    appStartTime: AppStartTimeSchema.exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'A tool results execution ID. @OutputOnly' })
      .exactOptional(),
    graphicsStats: GraphicsStatsSchema.meta({
      description:
        'Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.',
    }).exactOptional(),
    historyId: z
      .string()
      .meta({ description: 'A tool results history ID. @OutputOnly' })
      .exactOptional(),
    perfEnvironment: PerfEnvironmentSchema.meta({
      description: 'Describes the environment in which the performance metrics were collected',
    }).exactOptional(),
    perfMetrics: z
      .array(z.enum(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']))
      .meta({ description: 'Set of resource collected' })
      .exactOptional(),
    projectId: z.string().meta({ description: 'The cloud project @OutputOnly' }).exactOptional(),
    stepId: z.string().meta({ description: 'A tool results step ID. @OutputOnly' }).exactOptional(),
  })
  .meta({ description: 'A summary of perf metrics collected and performance environment info' })

export type PerfMetricsSummary = z.infer<typeof PerfMetricsSummarySchema>

export const PerformedGoogleLoginSchema = z
  .object({})
  .meta({ description: 'A notification that Robo signed in with Google.' })

export type PerformedGoogleLogin = z.infer<typeof PerformedGoogleLoginSchema>

export const PerformedMonkeyActionsSchema = z
  .object({
    totalActions: z
      .int32()
      .meta({ description: 'The total number of monkey actions performed during the crawl.' })
      .exactOptional(),
  })
  .meta({ description: 'A notification that Robo performed some monkey actions.' })

export type PerformedMonkeyActions = z.infer<typeof PerformedMonkeyActionsSchema>

export const ProjectSettingsSchema = z
  .object({
    defaultBucket: z
      .string()
      .meta({
        description:
          'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
      })
      .exactOptional(),
  })
  .meta({ description: 'Per-project settings for the Tool Results service.' })

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const PublishXunitXmlFilesRequestSchema = z
  .object({
    xunitXmlFiles: z
      .array(FileReferenceSchema)
      .meta({
        description:
          'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for StepService.PublishXunitXmlFiles.' })

export type PublishXunitXmlFilesRequest = z.infer<typeof PublishXunitXmlFilesRequestSchema>

export const RoboScriptExecutionSchema = z
  .object({
    successfulActions: z
      .int32()
      .meta({ description: 'The number of Robo script actions executed successfully.' })
      .exactOptional(),
    totalActions: z
      .int32()
      .meta({ description: 'The total number of actions in the Robo script.' })
      .exactOptional(),
  })
  .meta({ description: 'Execution stats for a user-provided Robo script.' })

export type RoboScriptExecution = z.infer<typeof RoboScriptExecutionSchema>

export const StartActivityNotFoundSchema = z
  .object({ action: z.string().exactOptional(), uri: z.string().exactOptional() })
  .meta({ description: 'User provided intent failed to resolve to an activity.' })

export type StartActivityNotFound = z.infer<typeof StartActivityNotFoundSchema>

export const UIElementTooDeepSchema = z
  .object({
    depth: z.int32().meta({ description: 'The depth of the screen element' }).exactOptional(),
    screenId: z.string().meta({ description: 'The screen id of the element' }).exactOptional(),
    screenStateId: z
      .string()
      .meta({ description: 'The screen state id of the element' })
      .exactOptional(),
  })
  .meta({
    description: 'A warning that the screen hierarchy is deeper than the recommended threshold.',
  })

export type UIElementTooDeep = z.infer<typeof UIElementTooDeepSchema>

export const UnspecifiedWarningSchema = z
  .object({})
  .meta({ description: 'Default unspecified warning.' })

export type UnspecifiedWarning = z.infer<typeof UnspecifiedWarningSchema>

export const UnusedRoboDirectiveSchema = z
  .object({
    resourceName: z
      .string()
      .meta({ description: 'The name of the resource that was unused.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional details of an unused robodirective.' })

export type UnusedRoboDirective = z.infer<typeof UnusedRoboDirectiveSchema>

export const UsedRoboDirectiveSchema = z
  .object({
    resourceName: z
      .string()
      .meta({ description: 'The name of the resource that was used.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional details of a used Robo directive.' })

export type UsedRoboDirective = z.infer<typeof UsedRoboDirectiveSchema>

export const UsedRoboIgnoreDirectiveSchema = z
  .object({
    resourceName: z
      .string()
      .meta({ description: 'The name of the resource that was ignored.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
  })

export type UsedRoboIgnoreDirective = z.infer<typeof UsedRoboIgnoreDirectiveSchema>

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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHandler = defineHandler({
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
    filterByName: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListHistoriesResponseSchema,
})

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHandler = defineHandler({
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
  json: HistorySchema,
  response: HistorySchema,
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), historyId: z.string() }),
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
  response: HistorySchema,
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string() }),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListExecutionsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string() }),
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
    json: ExecutionSchema,
    response: ExecutionSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
    response: ExecutionSchema,
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
    json: ExecutionSchema,
    response: ExecutionSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
    response: ListScreenshotClustersResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      clusterId: z.string(),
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
    response: ScreenshotClusterSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListEnvironmentsResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      environmentId: z.string(),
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
    response: EnvironmentSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListStepsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), historyId: z.string(), executionId: z.string() }),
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
    json: StepSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
    response: StepSchema,
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
      requestId: z.string().exactOptional(),
    }),
    json: StepSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
    response: PerfMetricsSummarySchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
    json: PerfMetricsSummarySchema,
    response: PerfMetricsSummarySchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics'])),
        )
        .exactOptional(),
    }),
    response: ListPerfSampleSeriesResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
    json: PerfSampleSeriesSchema,
    response: PerfSampleSeriesSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
      sampleSeriesId: z.string(),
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
    response: PerfSampleSeriesSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
      sampleSeriesId: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListPerfSamplesResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
      sampleSeriesId: z.string(),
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
    json: BatchCreatePerfSamplesRequestSchema,
    response: BatchCreatePerfSamplesResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListTestCasesResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
      testCaseId: z.string(),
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
    response: TestCaseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ListStepThumbnailsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFilesHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      historyId: z.string(),
      executionId: z.string(),
      stepId: z.string(),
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
    json: PublishXunitXmlFilesRequestSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdSettingsHandler = defineHandler({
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
  }),
  response: ProjectSettingsSchema,
})

export const postToolresultsV1beta3ProjectsProjectIdInitializeSettingsHandler = defineHandler({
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
  }),
  response: ProjectSettingsSchema,
})

export const getToolresultsV1beta3NameAccessibilityClustersHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    locale: z.string().exactOptional(),
  }),
  response: ListStepAccessibilityClustersResponseSchema,
})
