import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const StackTraceSchema = Schema.Struct({
  exception: Schema.optionalKey(
    Schema.String.annotate({ description: 'The stack trace message. Required' }),
  ),
}).annotate({ description: 'A stacktrace.' })

export type StackTrace = Schema.Schema.Type<typeof StackTraceSchema>

export const ANRSchema = Schema.Struct({
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({ description: 'The stack trace of the ANR crash. Optional.' }),
  ),
}).annotate({ description: 'Additional details for an ANR crash.' })

export type ANR = Schema.Schema.Type<typeof ANRSchema>

export const AndroidAppInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the app. Optional' }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package name of the app. Required.' }),
  ),
  versionCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal version code of the app. Optional.' }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version name of the app. Optional.' }),
  ),
}).annotate({ description: 'Android app information.' })

export type AndroidAppInfo = Schema.Schema.Type<typeof AndroidAppInfoSchema>

export const AndroidInstrumentationTestSchema = Schema.Struct({
  testPackageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The java package for the test to be executed. Required',
    }),
  ),
  testRunnerClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'The InstrumentationTestRunner class. Required' }),
  ),
  testTargets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
    }),
  ),
  useOrchestrator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
    }),
  ),
}).annotate({
  description:
    'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
})

export type AndroidInstrumentationTest = Schema.Schema.Type<typeof AndroidInstrumentationTestSchema>

export const AndroidRoboTestSchema = Schema.Struct({
  appInitialActivity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The initial activity that should be used to start the app. Optional',
    }),
  ),
  bootstrapPackageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The java package for the bootstrap. Optional' }),
  ),
  bootstrapRunnerClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'The runner class for the bootstrap. Optional' }),
  ),
  maxDepth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The max depth of the traversal stack Robo can explore. Optional',
    }),
  ),
  maxSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
    }),
  ),
}).annotate({
  description:
    'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
})

export type AndroidRoboTest = Schema.Schema.Type<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = Schema.Struct({}).annotate({
  description:
    'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
})

export type AndroidTestLoop = Schema.Schema.Type<typeof AndroidTestLoopSchema>

export const DurationSchema = Schema.Struct({
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
    }),
  ),
}).annotate({
  description:
    ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
})

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const AndroidTestSchema = Schema.Struct({
  androidAppInfo: Schema.optionalKey(
    AndroidAppInfoSchema.annotate({ description: 'Information about the application under test.' }),
  ),
  androidInstrumentationTest: Schema.optionalKey(
    AndroidInstrumentationTestSchema.annotate({ description: 'An Android instrumentation test.' }),
  ),
  androidRoboTest: Schema.optionalKey(
    AndroidRoboTestSchema.annotate({ description: 'An Android robo test.' }),
  ),
  androidTestLoop: Schema.optionalKey(
    AndroidTestLoopSchema.annotate({ description: 'An Android test loop.' }),
  ),
  testTimeout: Schema.optionalKey(
    DurationSchema.annotate({
      description: 'Max time a test is allowed to run before it is automatically cancelled.',
    }),
  ),
}).annotate({ description: 'An Android mobile test specification.' })

export type AndroidTest = Schema.Schema.Type<typeof AndroidTestSchema>

export const AnySchema = Schema.Struct({
  typeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Must be a valid serialized protocol buffer of the above specified type.',
    }),
  ),
}).annotate({
  description:
    ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
})

export type Any = Schema.Schema.Type<typeof AnySchema>

export const AppStartTimeSchema = Schema.Struct({
  fullyDrawnTime: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        'Optional. The time from app start to reaching the developer-reported "fully drawn" time. This is only stored if the app includes a call to Activity.reportFullyDrawn(). See https://developer.android.com/topic/performance/launch-time.html#time-full',
    }),
  ),
  initialDisplayTime: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        'The time from app start to the first displayed activity being drawn, as reported in Logcat. See https://developer.android.com/topic/performance/launch-time.html#time-initial',
    }),
  ),
})

export type AppStartTime = Schema.Schema.Type<typeof AppStartTimeSchema>

export const AvailableDeepLinksSchema = Schema.Struct({}).annotate({
  description: 'A suggestion to use deep links for a Robo run.',
})

export type AvailableDeepLinks = Schema.Schema.Type<typeof AvailableDeepLinksSchema>

export const BasicPerfSampleSeriesSchema = Schema.Struct({
  perfMetricType: Schema.optionalKey(
    Schema.Literals(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']),
  ),
  perfUnit: Schema.optionalKey(
    Schema.Literals([
      'perfUnitUnspecified',
      'kibibyte',
      'percent',
      'bytesPerSecond',
      'framesPerSecond',
      'byte',
    ]),
  ),
  sampleSeriesLabel: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
}).annotate({
  description: 'Encapsulates the metadata for basic sample series represented by a line chart',
})

export type BasicPerfSampleSeries = Schema.Schema.Type<typeof BasicPerfSampleSeriesSchema>

export const TimestampSchema = Schema.Struct({
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
    }),
  ),
}).annotate({
  description:
    'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const PerfSampleSchema = Schema.Struct({
  sampleTime: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'Timestamp of collection.' }),
  ),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'Value observed' })),
}).annotate({ description: 'Resource representing a single performance measure or data point' })

export type PerfSample = Schema.Schema.Type<typeof PerfSampleSchema>

export const BatchCreatePerfSamplesRequestSchema = Schema.Struct({
  perfSamples: Schema.optionalKey(
    Schema.Array(PerfSampleSchema).annotate({
      description: 'The set of PerfSamples to create should not include existing timestamps',
    }),
  ),
}).annotate({
  description:
    'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
})

export type BatchCreatePerfSamplesRequest = Schema.Schema.Type<
  typeof BatchCreatePerfSamplesRequestSchema
>

export const BatchCreatePerfSamplesResponseSchema = Schema.Struct({
  perfSamples: Schema.optionalKey(Schema.Array(PerfSampleSchema)),
})

export type BatchCreatePerfSamplesResponse = Schema.Schema.Type<
  typeof BatchCreatePerfSamplesResponseSchema
>

export const BlankScreenSchema = Schema.Struct({
  screenId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The screen id of the element' }),
  ),
}).annotate({
  description:
    'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
})

export type BlankScreen = Schema.Schema.Type<typeof BlankScreenSchema>

export const CPUInfoSchema = Schema.Struct({
  cpuProcessor: Schema.optionalKey(
    Schema.String.annotate({
      description: "description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'",
    }),
  ),
  cpuSpeedInGhz: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'the CPU clock speed in GHz' }),
  ),
  numberOfCores: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'the number of CPU cores' }),
  ),
})

export type CPUInfo = Schema.Schema.Type<typeof CPUInfoSchema>

export const CrashDialogErrorSchema = Schema.Struct({
  crashPackage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the package that caused the dialog.' }),
  ),
}).annotate({ description: 'Crash dialog was detected during the test execution' })

export type CrashDialogError = Schema.Schema.Type<typeof CrashDialogErrorSchema>

export const DetectedAppSplashScreenSchema = Schema.Struct({}).annotate({
  description:
    'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
})

export type DetectedAppSplashScreen = Schema.Schema.Type<typeof DetectedAppSplashScreenSchema>

export const DeviceOutOfMemorySchema = Schema.Struct({}).annotate({
  description: 'A warning that device ran out of memory',
})

export type DeviceOutOfMemory = Schema.Schema.Type<typeof DeviceOutOfMemorySchema>

export const EncounteredLoginScreenSchema = Schema.Struct({
  distinctScreens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of encountered distinct login screens.',
    }),
  ),
  screenIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Subset of login screens.' }),
  ),
}).annotate({ description: 'Additional details about encountered login screens.' })

export type EncounteredLoginScreen = Schema.Schema.Type<typeof EncounteredLoginScreenSchema>

export const EncounteredNonAndroidUiWidgetScreenSchema = Schema.Struct({
  distinctScreens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of encountered distinct screens with non Android UI widgets.',
    }),
  ),
  screenIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Subset of screens which contain non Android UI widgets.',
    }),
  ),
}).annotate({
  description:
    'Additional details about encountered screens with elements that are not Android UI widgets.',
})

export type EncounteredNonAndroidUiWidgetScreen = Schema.Schema.Type<
  typeof EncounteredNonAndroidUiWidgetScreenSchema
>

export const EnvironmentDimensionValueEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type EnvironmentDimensionValueEntry = Schema.Schema.Type<
  typeof EnvironmentDimensionValueEntrySchema
>

export const FailureDetailSchema = Schema.Struct({
  crashed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the failure was severe because the system (app) under test crashed.',
    }),
  ),
  deviceOutOfMemory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the device ran out of memory during a test, causing the test to crash.',
    }),
  ),
  failedRoboscript: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
    }),
  ),
  notInstalled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
    }),
  ),
  otherNativeCrash: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If a native process (including any other than the app) crashed.',
    }),
  ),
  timedOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the test overran some time limit, and that is why it failed.',
    }),
  ),
  unableToCrawl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the robo was unable to crawl the app; perhaps because the app did not start.',
    }),
  ),
}).annotate({ description: 'Details for an outcome with a FAILURE outcome summary.' })

export type FailureDetail = Schema.Schema.Type<typeof FailureDetailSchema>

export const InconclusiveDetailSchema = Schema.Struct({
  abortedByUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
    }),
  ),
  hasErrorLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If results are being provided to the user in certain cases of infrastructure failures',
    }),
  ),
  infrastructureFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
    }),
  ),
}).annotate({ description: 'Details for an outcome with an INCONCLUSIVE outcome summary.' })

export type InconclusiveDetail = Schema.Schema.Type<typeof InconclusiveDetailSchema>

export const SkippedDetailSchema = Schema.Struct({
  incompatibleAppVersion: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If the App doesn't support the specific API level." }),
  ),
  incompatibleArchitecture: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If the App doesn't run on the specific architecture, for example, x86.",
    }),
  ),
  incompatibleDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If the requested OS version doesn't run on the specific device model.",
    }),
  ),
}).annotate({ description: 'Details for an outcome with a SKIPPED outcome summary.' })

export type SkippedDetail = Schema.Schema.Type<typeof SkippedDetailSchema>

export const SuccessDetailSchema = Schema.Struct({
  otherNativeCrash: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If a native process other than the app crashed.' }),
  ),
}).annotate({ description: 'Details for an outcome with a SUCCESS outcome summary. LINT.IfChange' })

export type SuccessDetail = Schema.Schema.Type<typeof SuccessDetailSchema>

export const OutcomeSchema = Schema.Struct({
  failureDetail: Schema.optionalKey(
    FailureDetailSchema.annotate({
      description:
        'More information about a FAILURE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not FAILURE. Optional',
    }),
  ),
  inconclusiveDetail: Schema.optionalKey(
    InconclusiveDetailSchema.annotate({
      description:
        'More information about an INCONCLUSIVE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not INCONCLUSIVE. Optional',
    }),
  ),
  skippedDetail: Schema.optionalKey(
    SkippedDetailSchema.annotate({
      description:
        'More information about a SKIPPED outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SKIPPED. Optional',
    }),
  ),
  successDetail: Schema.optionalKey(
    SuccessDetailSchema.annotate({
      description:
        'More information about a SUCCESS outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SUCCESS. Optional',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.Literals(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky']).annotate({
      description: 'The simplest way to interpret a result. Required',
    }),
  ),
}).annotate({ description: 'Interprets a result so that humans and machines can act on it.' })

export type Outcome = Schema.Schema.Type<typeof OutcomeSchema>

export const FileReferenceSchema = Schema.Struct({
  fileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
    }),
  ),
}).annotate({ description: 'A reference to a file.' })

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const TestSuiteOverviewSchema = Schema.Struct({
  elapsedTime: Schema.optionalKey(
    DurationSchema.annotate({ description: 'Elapsed time of test suite.' }),
  ),
  errorCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
    }),
  ),
  failureCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
    }),
  ),
  flakyCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the test suite. - In create/response: always set - In update request: never',
    }),
  ),
  skippedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
    }),
  ),
  xmlSource: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description:
        'If this test suite was parsed from XML, this is the URI where the original XML file is stored. Note: Multiple test suites can share the same xml_source Returns INVALID_ARGUMENT if the uri format is not supported. - In create/response: optional - In update request: never',
    }),
  ),
}).annotate({
  description:
    'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
})

export type TestSuiteOverview = Schema.Schema.Type<typeof TestSuiteOverviewSchema>

export const MergedResultSchema = Schema.Struct({
  outcome: Schema.optionalKey(OutcomeSchema.annotate({ description: 'Outcome of the resource' })),
  state: Schema.optionalKey(
    Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
      description: 'State of the resource',
    }),
  ),
  testSuiteOverviews: Schema.optionalKey(
    Schema.Array(TestSuiteOverviewSchema).annotate({
      description:
        'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
    }),
  ),
}).annotate({
  description:
    'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
})

export type MergedResult = Schema.Schema.Type<typeof MergedResultSchema>

export const ResultsStorageSchema = Schema.Struct({
  resultsStoragePath: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'The root directory for test results.' }),
  ),
  xunitXmlFile: Schema.optionalKey(
    FileReferenceSchema.annotate({ description: 'The path to the Xunit XML file.' }),
  ),
}).annotate({ description: 'The storage for test results.' })

export type ResultsStorage = Schema.Schema.Type<typeof ResultsStorageSchema>

export const StepSummarySchema = Schema.Struct({}).annotate({
  description: 'Lightweight summary of a step within this execution.',
})

export type StepSummary = Schema.Schema.Type<typeof StepSummarySchema>

export const ShardSummarySchema = Schema.Struct({
  runs: Schema.optionalKey(
    Schema.Array(StepSummarySchema).annotate({
      description:
        'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
    }),
  ),
  shardResult: Schema.optionalKey(
    MergedResultSchema.annotate({ description: 'Merged result of the shard.' }),
  ),
}).annotate({ description: 'Result summary for a shard in an environment.' })

export type ShardSummary = Schema.Schema.Type<typeof ShardSummarySchema>

export const EnvironmentSchema = Schema.Struct({
  completionTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'Output only. The time when the Environment status was set to complete. This value will be set automatically when state transitions to COMPLETE.',
    }),
  ),
  creationTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description: 'Output only. The time when the Environment was created.',
    }),
  ),
  dimensionValue: Schema.optionalKey(
    Schema.Array(EnvironmentDimensionValueEntrySchema).annotate({
      description:
        'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
    }),
  ),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. An Environment id.' }),
  ),
  environmentResult: Schema.optionalKey(
    MergedResultSchema.annotate({ description: 'Merged result of the environment.' }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. An Execution id.' }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A History id.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. A Project id.' }),
  ),
  resultsStorage: Schema.optionalKey(
    ResultsStorageSchema.annotate({
      description: 'The location where output files are stored in the user bucket.',
    }),
  ),
  shardSummaries: Schema.optionalKey(
    Schema.Array(ShardSummarySchema).annotate({
      description:
        'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
    }),
  ),
}).annotate({
  description:
    'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const MatrixDimensionDefinitionSchema = Schema.Struct({}).annotate({
  description: 'One dimension of the matrix of different runs of a step.',
})

export type MatrixDimensionDefinition = Schema.Schema.Type<typeof MatrixDimensionDefinitionSchema>

export const IosAppInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the app. Required' }),
  ),
}).annotate({ description: 'iOS app information' })

export type IosAppInfo = Schema.Schema.Type<typeof IosAppInfoSchema>

export const IosRoboTestSchema = Schema.Struct({}).annotate({
  description: 'A Robo test for an iOS application.',
})

export type IosRoboTest = Schema.Schema.Type<typeof IosRoboTestSchema>

export const IosTestLoopSchema = Schema.Struct({
  bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle ID of the app.' })),
}).annotate({ description: 'A game loop test of an iOS application.' })

export type IosTestLoop = Schema.Schema.Type<typeof IosTestLoopSchema>

export const IosXcTestSchema = Schema.Struct({
  bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle ID of the app.' })),
  xcodeVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Xcode version that the test was run with.' }),
  ),
}).annotate({ description: 'A test of an iOS application that uses the XCTest framework.' })

export type IosXcTest = Schema.Schema.Type<typeof IosXcTestSchema>

export const IosTestSchema = Schema.Struct({
  iosAppInfo: Schema.optionalKey(
    IosAppInfoSchema.annotate({ description: 'Information about the application under test.' }),
  ),
  iosRoboTest: Schema.optionalKey(IosRoboTestSchema.annotate({ description: 'An iOS Robo test.' })),
  iosTestLoop: Schema.optionalKey(IosTestLoopSchema.annotate({ description: 'An iOS test loop.' })),
  iosXcTest: Schema.optionalKey(IosXcTestSchema.annotate({ description: 'An iOS XCTest.' })),
  testTimeout: Schema.optionalKey(
    DurationSchema.annotate({
      description: 'Max time a test is allowed to run before it is automatically cancelled.',
    }),
  ),
}).annotate({ description: 'A iOS mobile test specification' })

export type IosTest = Schema.Schema.Type<typeof IosTestSchema>

export const SpecificationSchema = Schema.Struct({
  androidTest: Schema.optionalKey(
    AndroidTestSchema.annotate({ description: 'An Android mobile test execution specification.' }),
  ),
  iosTest: Schema.optionalKey(
    IosTestSchema.annotate({ description: 'An iOS mobile test execution specification.' }),
  ),
}).annotate({ description: 'The details about how to run the execution.' })

export type Specification = Schema.Schema.Type<typeof SpecificationSchema>

export const ExecutionSchema = Schema.Struct({
  completionTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
    }),
  ),
  creationTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
    }),
  ),
  dimensionDefinitions: Schema.optionalKey(
    Schema.Array(MatrixDimensionDefinitionSchema).annotate({
      description:
        'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
    }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
    }),
  ),
  outcome: Schema.optionalKey(
    OutcomeSchema.annotate({
      description:
        'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
  specification: Schema.optionalKey(
    SpecificationSchema.annotate({
      description:
        'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
      description:
        'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
    }),
  ),
  testExecutionMatrixId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
    }),
  ),
}).annotate({
  description:
    'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
})

export type Execution = Schema.Schema.Type<typeof ExecutionSchema>

export const FailedToInstallSchema = Schema.Struct({}).annotate({
  description: 'Failed to install the APK.',
})

export type FailedToInstall = Schema.Schema.Type<typeof FailedToInstallSchema>

export const FatalExceptionSchema = Schema.Struct({
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({ description: 'The stack trace of the fatal exception. Optional.' }),
  ),
}).annotate({ description: 'Additional details for a fatal exception.' })

export type FatalException = Schema.Schema.Type<typeof FatalExceptionSchema>

export const GraphicsStatsBucketSchema = Schema.Struct({
  frameCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of frames in the bucket.' }),
  ),
  renderMillis: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lower bound of render time in milliseconds.' }),
  ),
})

export type GraphicsStatsBucket = Schema.Schema.Type<typeof GraphicsStatsBucketSchema>

export const GraphicsStatsSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(GraphicsStatsBucketSchema).annotate({
      description:
        'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
    }),
  ),
  highInputLatencyCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total "high input latency" events.' }),
  ),
  jankyFrames: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total frames with slow render time. Should be <= total_frames.',
    }),
  ),
  missedVsyncCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total "missed vsync" events.' }),
  ),
  p50Millis: Schema.optionalKey(
    Schema.String.annotate({ description: '50th percentile frame render time in milliseconds.' }),
  ),
  p90Millis: Schema.optionalKey(
    Schema.String.annotate({ description: '90th percentile frame render time in milliseconds.' }),
  ),
  p95Millis: Schema.optionalKey(
    Schema.String.annotate({ description: '95th percentile frame render time in milliseconds.' }),
  ),
  p99Millis: Schema.optionalKey(
    Schema.String.annotate({ description: '99th percentile frame render time in milliseconds.' }),
  ),
  slowBitmapUploadCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total "slow bitmap upload" events.' }),
  ),
  slowDrawCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total "slow draw" events.' }),
  ),
  slowUiThreadCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total "slow UI thread" events.' }),
  ),
  totalFrames: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total frames rendered by package.' }),
  ),
}).annotate({
  description:
    "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
})

export type GraphicsStats = Schema.Schema.Type<typeof GraphicsStatsSchema>

export const HistorySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
    }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
    }),
  ),
  testPlatform: Schema.optionalKey(
    Schema.Literals(['unknownPlatform', 'android', 'ios']).annotate({
      description:
        'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
    }),
  ),
}).annotate({
  description:
    'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
})

export type History = Schema.Schema.Type<typeof HistorySchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const TestCaseReferenceSchema = Schema.Struct({
  className: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the class.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the test case. Required.' }),
  ),
  testSuiteName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the test suite to which this test case belongs.',
    }),
  ),
}).annotate({
  description:
    'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
})

export type TestCaseReference = Schema.Schema.Type<typeof TestCaseReferenceSchema>

export const ToolOutputReferenceSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'The creation time of the file. - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
  output: Schema.optionalKey(
    FileReferenceSchema.annotate({
      description:
        'A FileReference to an output file. - In response: always set - In create/update request: always set',
    }),
  ),
  testCase: Schema.optionalKey(
    TestCaseReferenceSchema.annotate({
      description:
        'The test case to which this output file belongs. - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
}).annotate({ description: 'A reference to a ToolExecution output file.' })

export type ToolOutputReference = Schema.Schema.Type<typeof ToolOutputReferenceSchema>

export const ThumbnailSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The thumbnail\'s content type, i.e. "image/png". Always set.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
    }),
  ),
  heightPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the thumbnail, in pixels. Always set.',
    }),
  ),
  widthPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the thumbnail, in pixels. Always set.',
    }),
  ),
}).annotate({ description: 'A single thumbnail, with its size and format.' })

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const ImageSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'An error explaining why the thumbnail could not be rendered.',
    }),
  ),
  sourceImage: Schema.optionalKey(
    ToolOutputReferenceSchema.annotate({
      description:
        'A reference to the full-size, original image. This is the same as the tool_outputs entry for the image under its Step. Always set.',
    }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The step to which the image is attached. Always set.' }),
  ),
  thumbnail: Schema.optionalKey(ThumbnailSchema.annotate({ description: 'The thumbnail.' })),
}).annotate({ description: 'An image, with a link to the main image and a thumbnail.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const InAppPurchasesFoundSchema = Schema.Struct({
  inAppPurchasesFlowsExplored: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
    }),
  ),
  inAppPurchasesFlowsStarted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of in-app purchases flows started.',
    }),
  ),
}).annotate({ description: 'Additional details of in-app purchases encountered during the crawl.' })

export type InAppPurchasesFound = Schema.Schema.Type<typeof InAppPurchasesFoundSchema>

export const IndividualOutcomeSchema = Schema.Struct({
  multistepNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
    }),
  ),
  outcomeSummary: Schema.optionalKey(
    Schema.Literals(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky']),
  ),
  runDuration: Schema.optionalKey(
    DurationSchema.annotate({ description: 'How long it took for this step to run.' }),
  ),
  stepId: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
})

export type IndividualOutcome = Schema.Schema.Type<typeof IndividualOutcomeSchema>

export const InsufficientCoverageSchema = Schema.Struct({}).annotate({
  description: 'A warning that Robo did not crawl potentially important parts of the app.',
})

export type InsufficientCoverage = Schema.Schema.Type<typeof InsufficientCoverageSchema>

export const IosAppCrashedSchema = Schema.Struct({
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({ description: 'The stack trace, if one is available. Optional.' }),
  ),
}).annotate({ description: 'Additional details for an iOS app crash.' })

export type IosAppCrashed = Schema.Schema.Type<typeof IosAppCrashedSchema>

export const LauncherActivityNotFoundSchema = Schema.Struct({}).annotate({
  description: 'Failed to find the launcher activity of an app.',
})

export type LauncherActivityNotFound = Schema.Schema.Type<typeof LauncherActivityNotFoundSchema>

export const ListEnvironmentsResponseSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(EnvironmentSchema).annotate({ description: 'Environments. Always set.' }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Execution id Always set.' }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A History id. Always set.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Project id. Always set.' }),
  ),
}).annotate({ description: 'Response message for EnvironmentService.ListEnvironments.' })

export type ListEnvironmentsResponse = Schema.Schema.Type<typeof ListEnvironmentsResponseSchema>

export const ListExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(
    Schema.Array(ExecutionSchema).annotate({ description: 'Executions. Always set.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
    }),
  ),
})

export type ListExecutionsResponse = Schema.Schema.Type<typeof ListExecutionsResponseSchema>

export const ListHistoriesResponseSchema = Schema.Struct({
  histories: Schema.optionalKey(
    Schema.Array(HistorySchema).annotate({ description: 'Histories.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
    }),
  ),
}).annotate({ description: 'Response message for HistoryService.List' })

export type ListHistoriesResponse = Schema.Schema.Type<typeof ListHistoriesResponseSchema>

export const PerfSampleSeriesSchema = Schema.Struct({
  basicPerfSampleSeries: Schema.optionalKey(
    BasicPerfSampleSeriesSchema.annotate({
      description: 'Basic series represented by a line chart',
    }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results execution ID. @OutputOnly' }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results history ID. @OutputOnly' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cloud project @OutputOnly' }),
  ),
  sampleSeriesId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A sample series id @OutputOnly' }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results step ID. @OutputOnly' }),
  ),
}).annotate({
  description: 'Resource representing a collection of performance samples (or data points)',
})

export type PerfSampleSeries = Schema.Schema.Type<typeof PerfSampleSeriesSchema>

export const ListPerfSampleSeriesResponseSchema = Schema.Struct({
  perfSampleSeries: Schema.optionalKey(
    Schema.Array(PerfSampleSeriesSchema).annotate({
      description: 'The resulting PerfSampleSeries sorted by id',
    }),
  ),
})

export type ListPerfSampleSeriesResponse = Schema.Schema.Type<
  typeof ListPerfSampleSeriesResponseSchema
>

export const ListPerfSamplesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
    }),
  ),
  perfSamples: Schema.optionalKey(Schema.Array(PerfSampleSchema)),
})

export type ListPerfSamplesResponse = Schema.Schema.Type<typeof ListPerfSamplesResponseSchema>

export const ScreenSchema = Schema.Struct({
  fileReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'File reference of the png file. Required.' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Locale of the device that the screenshot was taken on. Required.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model of the device that the screenshot was taken on. Required.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OS version of the device that the screenshot was taken on. Required.',
    }),
  ),
})

export type Screen = Schema.Schema.Type<typeof ScreenSchema>

export const ScreenshotClusterSchema = Schema.Struct({
  activity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that describes the activity of every screen in the cluster.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for the cluster. @OutputOnly' }),
  ),
  keyScreen: Schema.optionalKey(
    ScreenSchema.annotate({
      description:
        'A singular screen that represents the cluster as a whole. This screen will act as the "cover" of the entire cluster. When users look at the clusters, only the key screen from each cluster will be shown. Which screen is the key screen is determined by the ClusteringAlgorithm',
    }),
  ),
  screens: Schema.optionalKey(
    Schema.Array(ScreenSchema).annotate({ description: 'Full list of screens.' }),
  ),
})

export type ScreenshotCluster = Schema.Schema.Type<typeof ScreenshotClusterSchema>

export const ListScreenshotClustersResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(ScreenshotClusterSchema).annotate({
      description: 'The set of clusters associated with an execution Always set',
    }),
  ),
})

export type ListScreenshotClustersResponse = Schema.Schema.Type<
  typeof ListScreenshotClustersResponseSchema
>

export const SafeHtmlProtoSchema = Schema.Struct({
  privateDoNotAccessOrElseSafeHtmlWrappedValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
    }),
  ),
}).annotate({
  description:
    "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
})

export type SafeHtmlProto = Schema.Schema.Type<typeof SafeHtmlProtoSchema>

export const RegionProtoSchema = Schema.Struct({
  heightPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height, in pixels. Always set.',
    }),
  ),
  leftPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The left side of the rectangle, in pixels. Always set.',
    }),
  ),
  topPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The top of the rectangle, in pixels. Always set.',
    }),
  ),
  widthPx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width, in pixels. Always set.',
    }),
  ),
}).annotate({ description: 'A rectangular region.' })

export type RegionProto = Schema.Schema.Type<typeof RegionProtoSchema>

export const SuggestionProtoSchema = Schema.Struct({
  helpUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference to a help center article concerning this type of suggestion. Always set.',
    }),
  ),
  longMessage: Schema.optionalKey(
    SafeHtmlProtoSchema.annotate({
      description:
        "Message, in the user's language, explaining the suggestion, which may contain markup. Always set.",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['unknownPriority', 'error', 'warning', 'info']).annotate({
      description: 'Relative importance of a suggestion. Always set.',
    }),
  ),
  pseudoResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
    }),
  ),
  region: Schema.optionalKey(
    RegionProtoSchema.annotate({
      description: 'Region within the screenshot that is relevant to this suggestion. Optional.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference to a view element, identified by its resource name, if it has one.',
    }),
  ),
  screenId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
    }),
  ),
  secondaryPriority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
    }),
  ),
  shortMessage: Schema.optionalKey(
    SafeHtmlProtoSchema.annotate({
      description:
        "Concise message, in the user's language, representing the suggestion, which may contain markup. Always set.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "General title for the suggestion, in the user's language, without markup. Always set.",
    }),
  ),
})

export type SuggestionProto = Schema.Schema.Type<typeof SuggestionProtoSchema>

export const SuggestionClusterProtoSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
      'unknownCategory',
      'contentLabeling',
      'touchTargetSize',
      'lowContrast',
      'implementation',
    ]).annotate({
      description: 'Category in which these types of suggestions should appear. Always set.',
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Array(SuggestionProtoSchema).annotate({
      description:
        'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
    }),
  ),
}).annotate({
  description:
    "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
})

export type SuggestionClusterProto = Schema.Schema.Type<typeof SuggestionClusterProtoSchema>

export const ListStepAccessibilityClustersResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(SuggestionClusterProtoSchema).annotate({
      description:
        'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
    }),
  ),
}).annotate({
  description: 'Response message for AccessibilityService.ListStepAccessibilityClusters.',
})

export type ListStepAccessibilityClustersResponse = Schema.Schema.Type<
  typeof ListStepAccessibilityClustersResponseSchema
>

export const ListStepThumbnailsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
    }),
  ),
  thumbnails: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description:
        'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
    }),
  ),
}).annotate({ description: 'A response containing the thumbnails in a step.' })

export type ListStepThumbnailsResponse = Schema.Schema.Type<typeof ListStepThumbnailsResponseSchema>

export const StepDimensionValueEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type StepDimensionValueEntry = Schema.Schema.Type<typeof StepDimensionValueEntrySchema>

export const StepLabelsEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type StepLabelsEntry = Schema.Schema.Type<typeof StepLabelsEntrySchema>

export const PrimaryStepSchema = Schema.Struct({
  individualOutcome: Schema.optionalKey(
    Schema.Array(IndividualOutcomeSchema).annotate({
      description: 'Step Id and outcome of each individual step.',
    }),
  ),
  rollUp: Schema.optionalKey(
    Schema.Literals(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky']).annotate({
      description:
        'Rollup test status of multiple steps that were run with the same configuration as a group.',
    }),
  ),
}).annotate({
  description:
    'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
})

export type PrimaryStep = Schema.Schema.Type<typeof PrimaryStepSchema>

export const MultiStepSchema = Schema.Struct({
  multistepNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
    }),
  ),
  primaryStep: Schema.optionalKey(
    PrimaryStepSchema.annotate({ description: 'Present if it is a primary (original) step.' }),
  ),
  primaryStepId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Step Id of the primary (original) step, which might be this step.',
    }),
  ),
}).annotate({
  description: 'Details when multiple steps are run with the same configuration as a group.',
})

export type MultiStep = Schema.Schema.Type<typeof MultiStepSchema>

export const TestIssueSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['unspecifiedCategory', 'common', 'robo']).annotate({
      description: 'Category of issue. Required.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief human-readable message describing the issue. Required.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['unspecifiedSeverity', 'info', 'suggestion', 'warning', 'severe']).annotate({
      description: 'Severity of issue. Required.',
    }),
  ),
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({
      description: 'Deprecated in favor of stack trace fields inside specific warnings.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of issue. Required.' }),
  ),
  warning: Schema.optionalKey(
    AnySchema.annotate({
      description:
        'Warning message with additional details of the issue. Should always be a message from com.google.devtools.toolresults.v1.warnings',
    }),
  ),
}).annotate({ description: 'An issue detected occurring during a test execution.' })

export type TestIssue = Schema.Schema.Type<typeof TestIssueSchema>

export const TestTimingSchema = Schema.Struct({
  testProcessDuration: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        'How long it took to run the test process. - In response: present if previously set. - In create/update request: optional',
    }),
  ),
}).annotate({ description: 'Testing timing break down to know phases.' })

export type TestTiming = Schema.Schema.Type<typeof TestTimingSchema>

export const ToolExitCodeSchema = Schema.Struct({
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
    }),
  ),
}).annotate({ description: 'Exit code from a tool execution.' })

export type ToolExitCode = Schema.Schema.Type<typeof ToolExitCodeSchema>

export const ToolExecutionSchema = Schema.Struct({
  commandLineArguments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
    }),
  ),
  exitCode: Schema.optionalKey(
    ToolExitCodeSchema.annotate({
      description:
        'Tool execution exit code. This field will be set once the tool has exited. - In response: present if set by create/update request - In create request: optional - In update request: optional, a FAILED_PRECONDITION error will be returned if an exit_code is already set.',
    }),
  ),
  toolLogs: Schema.optionalKey(
    Schema.Array(FileReferenceSchema).annotate({
      description:
        'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
    }),
  ),
  toolOutputs: Schema.optionalKey(
    Schema.Array(ToolOutputReferenceSchema).annotate({
      description:
        'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
    }),
  ),
}).annotate({
  description:
    'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
})

export type ToolExecution = Schema.Schema.Type<typeof ToolExecutionSchema>

export const TestExecutionStepSchema = Schema.Struct({
  testIssues: Schema.optionalKey(
    Schema.Array(TestIssueSchema).annotate({
      description:
        'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
    }),
  ),
  testSuiteOverviews: Schema.optionalKey(
    Schema.Array(TestSuiteOverviewSchema).annotate({
      description:
        'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
    }),
  ),
  testTiming: Schema.optionalKey(
    TestTimingSchema.annotate({
      description:
        'The timing break down of the test execution. - In response: present if set by create or update - In create/update request: optional',
    }),
  ),
  toolExecution: Schema.optionalKey(
    ToolExecutionSchema.annotate({
      description:
        'Represents the execution of the test runner. The exit code of this tool will be used to determine if the test passed. - In response: always set - In create/update request: optional',
    }),
  ),
}).annotate({
  description:
    "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
})

export type TestExecutionStep = Schema.Schema.Type<typeof TestExecutionStepSchema>

export const ToolExecutionStepSchema = Schema.Struct({
  toolExecution: Schema.optionalKey(
    ToolExecutionSchema.annotate({
      description:
        'A Tool execution. - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
}).annotate({
  description:
    'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
})

export type ToolExecutionStep = Schema.Schema.Type<typeof ToolExecutionStepSchema>

export const StepSchema = Schema.Struct({
  completionTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
    }),
  ),
  creationTime: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'The time when the step was created. - In response: always set - In create/update request: never set',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
  deviceUsageDuration: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
    }),
  ),
  dimensionValue: Schema.optionalKey(
    Schema.Array(StepDimensionValueEntrySchema).annotate({
      description:
        "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
    }),
  ),
  hasImages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(StepLabelsEntrySchema).annotate({
      description:
        "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
    }),
  ),
  multiStep: Schema.optionalKey(
    MultiStepSchema.annotate({
      description:
        "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
    }),
  ),
  outcome: Schema.optionalKey(
    OutcomeSchema.annotate({
      description:
        'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
    }),
  ),
  runDuration: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['unknownState', 'pending', 'inProgress', 'complete']).annotate({
      description:
        'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
    }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
    }),
  ),
  testExecutionStep: Schema.optionalKey(
    TestExecutionStepSchema.annotate({ description: 'An execution of a test runner.' }),
  ),
  toolExecutionStep: Schema.optionalKey(
    ToolExecutionStepSchema.annotate({
      description: "An execution of a tool (used for steps we don't explicitly support).",
    }),
  ),
}).annotate({
  description:
    "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
})

export type Step = Schema.Schema.Type<typeof StepSchema>

export const ListStepsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
    }),
  ),
  steps: Schema.optionalKey(Schema.Array(StepSchema).annotate({ description: 'Steps.' })),
}).annotate({ description: 'Response message for StepService.List.' })

export type ListStepsResponse = Schema.Schema.Type<typeof ListStepsResponseSchema>

export const TestCaseSchema = Schema.Struct({
  elapsedTime: Schema.optionalKey(
    DurationSchema.annotate({ description: 'The elapsed run time of the test case. Required.' }),
  ),
  endTime: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'The end time of the test case.' }),
  ),
  skippedMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why the test case was skipped. Present only for skipped test case',
    }),
  ),
  stackTraces: Schema.optionalKey(
    Schema.Array(StackTraceSchema).annotate({
      description:
        'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimestampSchema.annotate({ description: 'The start time of the test case.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['passed', 'failed', 'error', 'skipped', 'flaky']).annotate({
      description: 'The status of the test case. Required.',
    }),
  ),
  testCaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier within a Step for this Test Case.',
    }),
  ),
  testCaseReference: Schema.optionalKey(
    TestCaseReferenceSchema.annotate({
      description: 'Test case reference, e.g. name, class name and test suite name. Required.',
    }),
  ),
  toolOutputs: Schema.optionalKey(
    Schema.Array(ToolOutputReferenceSchema).annotate({
      description:
        'References to opaque files of any format output by the tool execution. @OutputOnly',
    }),
  ),
})

export type TestCase = Schema.Schema.Type<typeof TestCaseSchema>

export const ListTestCasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String),
  testCases: Schema.optionalKey(
    Schema.Array(TestCaseSchema).annotate({ description: 'List of test cases.' }),
  ),
}).annotate({ description: 'Response message for StepService.ListTestCases.' })

export type ListTestCasesResponse = Schema.Schema.Type<typeof ListTestCasesResponseSchema>

export const LogcatCollectionErrorSchema = Schema.Struct({}).annotate({
  description: 'A warning that there were issues in logcat collection.',
})

export type LogcatCollectionError = Schema.Schema.Type<typeof LogcatCollectionErrorSchema>

export const MemoryInfoSchema = Schema.Struct({
  memoryCapInKibibyte: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum memory that can be allocated to the process in KiB',
    }),
  ),
  memoryTotalInKibibyte: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total memory available on the device in KiB' }),
  ),
})

export type MemoryInfo = Schema.Schema.Type<typeof MemoryInfoSchema>

export const NativeCrashSchema = Schema.Struct({
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({ description: 'The stack trace of the native crash. Optional.' }),
  ),
}).annotate({ description: 'Additional details for a native crash.' })

export type NativeCrash = Schema.Schema.Type<typeof NativeCrashSchema>

export const PendingGoogleUpdateInsightSchema = Schema.Struct({
  nameOfGoogleLibrary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Google-provided library with the non-SDK API dependency.',
    }),
  ),
}).annotate({
  description:
    'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
})

export type PendingGoogleUpdateInsight = Schema.Schema.Type<typeof PendingGoogleUpdateInsightSchema>

export const UpgradeInsightSchema = Schema.Struct({
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the package to be upgraded.' }),
  ),
  upgradeToVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
    }),
  ),
}).annotate({
  description:
    'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
})

export type UpgradeInsight = Schema.Schema.Type<typeof UpgradeInsightSchema>

export const NonSdkApiInsightSchema = Schema.Struct({
  exampleTraceMessages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional sample stack traces, for which this insight applies (there should be at least one).',
    }),
  ),
  matcherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
    }),
  ),
  pendingGoogleUpdateInsight: Schema.optionalKey(
    PendingGoogleUpdateInsightSchema.annotate({
      description:
        'An insight indicating that the hidden API usage originates from a Google-provided library.',
    }),
  ),
  upgradeInsight: Schema.optionalKey(
    UpgradeInsightSchema.annotate({
      description:
        'An insight indicating that the hidden API usage originates from the use of a library that needs to be upgraded.',
    }),
  ),
}).annotate({ description: 'Non-SDK API insights (to address debugging solutions).' })

export type NonSdkApiInsight = Schema.Schema.Type<typeof NonSdkApiInsightSchema>

export const NonSdkApiSchema = Schema.Struct({
  apiSignature: Schema.optionalKey(
    Schema.String.annotate({ description: 'The signature of the Non-SDK API' }),
  ),
  exampleStackTraces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Example stack traces of this API being called.',
    }),
  ),
  insights: Schema.optionalKey(
    Schema.Array(NonSdkApiInsightSchema).annotate({
      description: 'Optional debugging insights for non-SDK API violations.',
    }),
  ),
  invocationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of times this API was observed to have been called.',
    }),
  ),
  list: Schema.optionalKey(
    Schema.Literals([
      'NONE',
      'WHITE',
      'BLACK',
      'GREY',
      'GREY_MAX_O',
      'GREY_MAX_P',
      'GREY_MAX_Q',
      'GREY_MAX_R',
    ]).annotate({ description: 'Which list this API appears on' }),
  ),
}).annotate({
  description:
    'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
})

export type NonSdkApi = Schema.Schema.Type<typeof NonSdkApiSchema>

export const NonSdkApiUsageViolationSchema = Schema.Struct({
  apiSignatures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Signatures of a subset of those hidden API's.",
    }),
  ),
  uniqueApis: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Total number of unique hidden API's accessed.",
    }),
  ),
}).annotate({ description: 'Additional details for a non-sdk API usage violation.' })

export type NonSdkApiUsageViolation = Schema.Schema.Type<typeof NonSdkApiUsageViolationSchema>

export const NonSdkApiUsageViolationReportSchema = Schema.Struct({
  exampleApis: Schema.optionalKey(
    Schema.Array(NonSdkApiSchema).annotate({ description: 'Examples of the detected API usages.' }),
  ),
  minSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum API level required for the application to run.',
    }),
  ),
  targetSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Specifies the API Level on which the application is designed to run.',
    }),
  ),
  uniqueApis: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Total number of unique Non-SDK API's accessed.",
    }),
  ),
}).annotate({ description: 'Contains a summary and examples of non-sdk API usage violations.' })

export type NonSdkApiUsageViolationReport = Schema.Schema.Type<
  typeof NonSdkApiUsageViolationReportSchema
>

export const OverlappingUIElementsSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Resource names of the overlapping screen elements',
    }),
  ),
  screenId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The screen id of the elements' }),
  ),
}).annotate({
  description:
    'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
})

export type OverlappingUIElements = Schema.Schema.Type<typeof OverlappingUIElementsSchema>

export const PerfEnvironmentSchema = Schema.Struct({
  cpuInfo: Schema.optionalKey(
    CPUInfoSchema.annotate({ description: 'CPU related environment info' }),
  ),
  memoryInfo: Schema.optionalKey(
    MemoryInfoSchema.annotate({ description: 'Memory related environment info' }),
  ),
}).annotate({ description: 'Encapsulates performance environment info' })

export type PerfEnvironment = Schema.Schema.Type<typeof PerfEnvironmentSchema>

export const PerfMetricsSummarySchema = Schema.Struct({
  appStartTime: Schema.optionalKey(AppStartTimeSchema),
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results execution ID. @OutputOnly' }),
  ),
  graphicsStats: Schema.optionalKey(
    GraphicsStatsSchema.annotate({
      description:
        'Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.',
    }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results history ID. @OutputOnly' }),
  ),
  perfEnvironment: Schema.optionalKey(
    PerfEnvironmentSchema.annotate({
      description: 'Describes the environment in which the performance metrics were collected',
    }),
  ),
  perfMetrics: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']),
    ).annotate({ description: 'Set of resource collected' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cloud project @OutputOnly' }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A tool results step ID. @OutputOnly' }),
  ),
}).annotate({ description: 'A summary of perf metrics collected and performance environment info' })

export type PerfMetricsSummary = Schema.Schema.Type<typeof PerfMetricsSummarySchema>

export const PerformedGoogleLoginSchema = Schema.Struct({}).annotate({
  description: 'A notification that Robo signed in with Google.',
})

export type PerformedGoogleLogin = Schema.Schema.Type<typeof PerformedGoogleLoginSchema>

export const PerformedMonkeyActionsSchema = Schema.Struct({
  totalActions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of monkey actions performed during the crawl.',
    }),
  ),
}).annotate({ description: 'A notification that Robo performed some monkey actions.' })

export type PerformedMonkeyActions = Schema.Schema.Type<typeof PerformedMonkeyActionsSchema>

export const ProjectSettingsSchema = Schema.Struct({
  defaultBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
    }),
  ),
}).annotate({ description: 'Per-project settings for the Tool Results service.' })

export type ProjectSettings = Schema.Schema.Type<typeof ProjectSettingsSchema>

export const PublishXunitXmlFilesRequestSchema = Schema.Struct({
  xunitXmlFiles: Schema.optionalKey(
    Schema.Array(FileReferenceSchema).annotate({
      description:
        'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
    }),
  ),
}).annotate({ description: 'Request message for StepService.PublishXunitXmlFiles.' })

export type PublishXunitXmlFilesRequest = Schema.Schema.Type<
  typeof PublishXunitXmlFilesRequestSchema
>

export const RoboScriptExecutionSchema = Schema.Struct({
  successfulActions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of Robo script actions executed successfully.',
    }),
  ),
  totalActions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of actions in the Robo script.',
    }),
  ),
}).annotate({ description: 'Execution stats for a user-provided Robo script.' })

export type RoboScriptExecution = Schema.Schema.Type<typeof RoboScriptExecutionSchema>

export const StartActivityNotFoundSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
}).annotate({ description: 'User provided intent failed to resolve to an activity.' })

export type StartActivityNotFound = Schema.Schema.Type<typeof StartActivityNotFoundSchema>

export const UIElementTooDeepSchema = Schema.Struct({
  depth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The depth of the screen element',
    }),
  ),
  screenId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The screen id of the element' }),
  ),
  screenStateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The screen state id of the element' }),
  ),
}).annotate({
  description: 'A warning that the screen hierarchy is deeper than the recommended threshold.',
})

export type UIElementTooDeep = Schema.Schema.Type<typeof UIElementTooDeepSchema>

export const UnspecifiedWarningSchema = Schema.Struct({}).annotate({
  description: 'Default unspecified warning.',
})

export type UnspecifiedWarning = Schema.Schema.Type<typeof UnspecifiedWarningSchema>

export const UnusedRoboDirectiveSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the resource that was unused.' }),
  ),
}).annotate({ description: 'Additional details of an unused robodirective.' })

export type UnusedRoboDirective = Schema.Schema.Type<typeof UnusedRoboDirectiveSchema>

export const UsedRoboDirectiveSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the resource that was used.' }),
  ),
}).annotate({ description: 'Additional details of a used Robo directive.' })

export type UsedRoboDirective = Schema.Schema.Type<typeof UsedRoboDirectiveSchema>

export const UsedRoboIgnoreDirectiveSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the resource that was ignored.' }),
  ),
}).annotate({
  description:
    'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
})

export type UsedRoboIgnoreDirective = Schema.Schema.Type<typeof UsedRoboIgnoreDirectiveSchema>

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
      filterByName: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListHistoriesResponseSchema),
})

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(HistorySchema),
  response: Schema.toStandardSchemaV1(HistorySchema),
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, historyId: Schema.String }),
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
  response: Schema.toStandardSchemaV1(HistorySchema),
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, historyId: Schema.String }),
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListExecutionsResponseSchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, historyId: Schema.String }),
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
        requestId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExecutionSchema),
    response: Schema.toStandardSchemaV1(ExecutionSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(ExecutionSchema),
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
        requestId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExecutionSchema),
    response: Schema.toStandardSchemaV1(ExecutionSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(ListScreenshotClustersResponseSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
    response: Schema.toStandardSchemaV1(ScreenshotClusterSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListEnvironmentsResponseSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        environmentId: Schema.String,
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
    response: Schema.toStandardSchemaV1(EnvironmentSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListStepsResponseSchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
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
        requestId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(StepSchema),
    response: Schema.toStandardSchemaV1(StepSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
    response: Schema.toStandardSchemaV1(StepSchema),
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
        requestId: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(StepSchema),
    response: Schema.toStandardSchemaV1(StepSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
    response: Schema.toStandardSchemaV1(PerfMetricsSummarySchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
    json: Schema.toStandardSchemaV1(PerfMetricsSummarySchema),
    response: Schema.toStandardSchemaV1(PerfMetricsSummarySchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
        filter: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'perfMetricTypeUnspecified',
                  'memory',
                  'cpu',
                  'network',
                  'graphics',
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListPerfSampleSeriesResponseSchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
    json: Schema.toStandardSchemaV1(PerfSampleSeriesSchema),
    response: Schema.toStandardSchemaV1(PerfSampleSeriesSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
        sampleSeriesId: Schema.String,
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
    response: Schema.toStandardSchemaV1(PerfSampleSeriesSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
        sampleSeriesId: Schema.String,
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListPerfSamplesResponseSchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
        sampleSeriesId: Schema.String,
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
    json: Schema.toStandardSchemaV1(BatchCreatePerfSamplesRequestSchema),
    response: Schema.toStandardSchemaV1(BatchCreatePerfSamplesResponseSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListTestCasesResponseSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
        testCaseId: Schema.String,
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
    response: Schema.toStandardSchemaV1(TestCaseSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
        pageSize: Schema.optionalKey(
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
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListStepThumbnailsResponseSchema),
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        historyId: Schema.String,
        executionId: Schema.String,
        stepId: Schema.String,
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
    json: Schema.toStandardSchemaV1(PublishXunitXmlFilesRequestSchema),
    response: Schema.toStandardSchemaV1(StepSchema),
  })

export const getToolresultsV1beta3ProjectsProjectIdSettingsHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSettingsSchema),
})

export const postToolresultsV1beta3ProjectsProjectIdInitializeSettingsHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSettingsSchema),
})

export const getToolresultsV1beta3NameAccessibilityClustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStepAccessibilityClustersResponseSchema),
})
