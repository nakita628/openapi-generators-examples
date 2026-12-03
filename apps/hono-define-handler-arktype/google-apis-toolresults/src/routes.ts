import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StackTraceSchema = type({
  'exception?': type('string').describe('The stack trace message. Required'),
}).describe('A stacktrace.')

export type StackTrace = typeof StackTraceSchema.infer

export const ANRSchema = type({
  'stackTrace?': StackTraceSchema.describe('The stack trace of the ANR crash. Optional.'),
}).describe('Additional details for an ANR crash.')

export type ANR = typeof ANRSchema.infer

export const AndroidAppInfoSchema = type({
  'name?': type('string').describe('The name of the app. Optional'),
  'packageName?': type('string').describe('The package name of the app. Required.'),
  'versionCode?': type('string').describe('The internal version code of the app. Optional.'),
  'versionName?': type('string').describe('The version name of the app. Optional.'),
}).describe('Android app information.')

export type AndroidAppInfo = typeof AndroidAppInfoSchema.infer

export const AndroidInstrumentationTestSchema = type({
  'testPackageId?': type('string').describe(
    'The java package for the test to be executed. Required',
  ),
  'testRunnerClass?': type('string').describe('The InstrumentationTestRunner class. Required'),
  'testTargets?': type('string[]').describe(
    'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
  ),
  'useOrchestrator?': type('boolean').describe(
    'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
  ),
}).describe(
  'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
)

export type AndroidInstrumentationTest = typeof AndroidInstrumentationTestSchema.infer

export const AndroidRoboTestSchema = type({
  'appInitialActivity?': type('string').describe(
    'The initial activity that should be used to start the app. Optional',
  ),
  'bootstrapPackageId?': type('string').describe('The java package for the bootstrap. Optional'),
  'bootstrapRunnerClass?': type('string').describe('The runner class for the bootstrap. Optional'),
  'maxDepth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max depth of the traversal stack Robo can explore. Optional',
  ),
  'maxSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
  ),
}).describe(
  'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
)

export type AndroidRoboTest = typeof AndroidRoboTestSchema.infer

export const AndroidTestLoopSchema = type({}).describe(
  'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
)

export type AndroidTestLoop = typeof AndroidTestLoopSchema.infer

export const DurationSchema = type({
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
  ),
  'seconds?': type('string').describe(
    'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
  ),
}).describe(
  ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
)

export type Duration = typeof DurationSchema.infer

export const AndroidTestSchema = type({
  'androidAppInfo?': AndroidAppInfoSchema.describe('Information about the application under test.'),
  'androidInstrumentationTest?': AndroidInstrumentationTestSchema.describe(
    'An Android instrumentation test.',
  ),
  'androidRoboTest?': AndroidRoboTestSchema.describe('An Android robo test.'),
  'androidTestLoop?': AndroidTestLoopSchema.describe('An Android test loop.'),
  'testTimeout?': DurationSchema.describe(
    'Max time a test is allowed to run before it is automatically cancelled.',
  ),
}).describe('An Android mobile test specification.')

export type AndroidTest = typeof AndroidTestSchema.infer

export const AnySchema = type({
  'typeUrl?': type('string').describe(
    'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
  ),
  'value?': type('string').describe(
    'Must be a valid serialized protocol buffer of the above specified type.',
  ),
}).describe(
  ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
)

export type Any = typeof AnySchema.infer

export const AppStartTimeSchema = type({
  'fullyDrawnTime?': DurationSchema.describe(
    'Optional. The time from app start to reaching the developer-reported "fully drawn" time. This is only stored if the app includes a call to Activity.reportFullyDrawn(). See https://developer.android.com/topic/performance/launch-time.html#time-full',
  ),
  'initialDisplayTime?': DurationSchema.describe(
    'The time from app start to the first displayed activity being drawn, as reported in Logcat. See https://developer.android.com/topic/performance/launch-time.html#time-initial',
  ),
})

export type AppStartTime = typeof AppStartTimeSchema.infer

export const AvailableDeepLinksSchema = type({}).describe(
  'A suggestion to use deep links for a Robo run.',
)

export type AvailableDeepLinks = typeof AvailableDeepLinksSchema.infer

export const BasicPerfSampleSeriesSchema = type({
  'perfMetricType?': "'perfMetricTypeUnspecified' | 'memory' | 'cpu' | 'network' | 'graphics'",
  'perfUnit?':
    "'perfUnitUnspecified' | 'kibibyte' | 'percent' | 'bytesPerSecond' | 'framesPerSecond' | 'byte'",
  'sampleSeriesLabel?':
    "'sampleSeriesTypeUnspecified' | 'memoryRssPrivate' | 'memoryRssShared' | 'memoryRssTotal' | 'memoryTotal' | 'cpuUser' | 'cpuKernel' | 'cpuTotal' | 'ntBytesTransferred' | 'ntBytesReceived' | 'networkSent' | 'networkReceived' | 'graphicsFrameRate'",
}).describe('Encapsulates the metadata for basic sample series represented by a line chart')

export type BasicPerfSampleSeries = typeof BasicPerfSampleSeriesSchema.infer

export const TimestampSchema = type({
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
  ),
  'seconds?': type('string').describe(
    'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
  ),
}).describe(
  'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
)

export type Timestamp = typeof TimestampSchema.infer

export const PerfSampleSchema = type({
  'sampleTime?': TimestampSchema.describe('Timestamp of collection.'),
  'value?': type('number').describe('Value observed'),
}).describe('Resource representing a single performance measure or data point')

export type PerfSample = typeof PerfSampleSchema.infer

export const BatchCreatePerfSamplesRequestSchema = type({
  'perfSamples?': type(PerfSampleSchema)
    .array()
    .describe('The set of PerfSamples to create should not include existing timestamps'),
}).describe(
  'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
)

export type BatchCreatePerfSamplesRequest = typeof BatchCreatePerfSamplesRequestSchema.infer

export const BatchCreatePerfSamplesResponseSchema = type({
  'perfSamples?': type(PerfSampleSchema).array(),
})

export type BatchCreatePerfSamplesResponse = typeof BatchCreatePerfSamplesResponseSchema.infer

export const BlankScreenSchema = type({
  'screenId?': type('string').describe('The screen id of the element'),
}).describe(
  'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
)

export type BlankScreen = typeof BlankScreenSchema.infer

export const CPUInfoSchema = type({
  'cpuProcessor?': type('string').describe(
    "description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'",
  ),
  'cpuSpeedInGhz?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('the CPU clock speed in GHz'),
  'numberOfCores?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'the number of CPU cores',
  ),
})

export type CPUInfo = typeof CPUInfoSchema.infer

export const CrashDialogErrorSchema = type({
  'crashPackage?': type('string').describe('The name of the package that caused the dialog.'),
}).describe('Crash dialog was detected during the test execution')

export type CrashDialogError = typeof CrashDialogErrorSchema.infer

export const DetectedAppSplashScreenSchema = type({}).describe(
  'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
)

export type DetectedAppSplashScreen = typeof DetectedAppSplashScreenSchema.infer

export const DeviceOutOfMemorySchema = type({}).describe('A warning that device ran out of memory')

export type DeviceOutOfMemory = typeof DeviceOutOfMemorySchema.infer

export const EncounteredLoginScreenSchema = type({
  'distinctScreens?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of encountered distinct login screens.',
  ),
  'screenIds?': type('string[]').describe('Subset of login screens.'),
}).describe('Additional details about encountered login screens.')

export type EncounteredLoginScreen = typeof EncounteredLoginScreenSchema.infer

export const EncounteredNonAndroidUiWidgetScreenSchema = type({
  'distinctScreens?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of encountered distinct screens with non Android UI widgets.',
  ),
  'screenIds?': type('string[]').describe(
    'Subset of screens which contain non Android UI widgets.',
  ),
}).describe(
  'Additional details about encountered screens with elements that are not Android UI widgets.',
)

export type EncounteredNonAndroidUiWidgetScreen =
  typeof EncounteredNonAndroidUiWidgetScreenSchema.infer

export const EnvironmentDimensionValueEntrySchema = type({ 'key?': 'string', 'value?': 'string' })

export type EnvironmentDimensionValueEntry = typeof EnvironmentDimensionValueEntrySchema.infer

export const FailureDetailSchema = type({
  'crashed?': type('boolean').describe(
    'If the failure was severe because the system (app) under test crashed.',
  ),
  'deviceOutOfMemory?': type('boolean').describe(
    'If the device ran out of memory during a test, causing the test to crash.',
  ),
  'failedRoboscript?': type('boolean').describe(
    'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
  ),
  'notInstalled?': type('boolean').describe(
    'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
  ),
  'otherNativeCrash?': type('boolean').describe(
    'If a native process (including any other than the app) crashed.',
  ),
  'timedOut?': type('boolean').describe(
    'If the test overran some time limit, and that is why it failed.',
  ),
  'unableToCrawl?': type('boolean').describe(
    'If the robo was unable to crawl the app; perhaps because the app did not start.',
  ),
}).describe('Details for an outcome with a FAILURE outcome summary.')

export type FailureDetail = typeof FailureDetailSchema.infer

export const InconclusiveDetailSchema = type({
  'abortedByUser?': type('boolean').describe(
    'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
  ),
  'hasErrorLogs?': type('boolean').describe(
    'If results are being provided to the user in certain cases of infrastructure failures',
  ),
  'infrastructureFailure?': type('boolean').describe(
    'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
  ),
}).describe('Details for an outcome with an INCONCLUSIVE outcome summary.')

export type InconclusiveDetail = typeof InconclusiveDetailSchema.infer

export const SkippedDetailSchema = type({
  'incompatibleAppVersion?': type('boolean').describe(
    "If the App doesn't support the specific API level.",
  ),
  'incompatibleArchitecture?': type('boolean').describe(
    "If the App doesn't run on the specific architecture, for example, x86.",
  ),
  'incompatibleDevice?': type('boolean').describe(
    "If the requested OS version doesn't run on the specific device model.",
  ),
}).describe('Details for an outcome with a SKIPPED outcome summary.')

export type SkippedDetail = typeof SkippedDetailSchema.infer

export const SuccessDetailSchema = type({
  'otherNativeCrash?': type('boolean').describe('If a native process other than the app crashed.'),
}).describe('Details for an outcome with a SUCCESS outcome summary. LINT.IfChange')

export type SuccessDetail = typeof SuccessDetailSchema.infer

export const OutcomeSchema = type({
  'failureDetail?': FailureDetailSchema.describe(
    'More information about a FAILURE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not FAILURE. Optional',
  ),
  'inconclusiveDetail?': InconclusiveDetailSchema.describe(
    'More information about an INCONCLUSIVE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not INCONCLUSIVE. Optional',
  ),
  'skippedDetail?': SkippedDetailSchema.describe(
    'More information about a SKIPPED outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SKIPPED. Optional',
  ),
  'successDetail?': SuccessDetailSchema.describe(
    'More information about a SUCCESS outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SUCCESS. Optional',
  ),
  'summary?': type(
    "'unset' | 'success' | 'failure' | 'inconclusive' | 'skipped' | 'flaky'",
  ).describe('The simplest way to interpret a result. Required'),
}).describe('Interprets a result so that humans and machines can act on it.')

export type Outcome = typeof OutcomeSchema.infer

export const FileReferenceSchema = type({
  'fileUri?': type('string').describe(
    'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
  ),
}).describe('A reference to a file.')

export type FileReference = typeof FileReferenceSchema.infer

export const TestSuiteOverviewSchema = type({
  'elapsedTime?': DurationSchema.describe('Elapsed time of test suite.'),
  'errorCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
  ),
  'failureCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
  ),
  'flakyCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
  ),
  'name?': type('string').describe(
    'The name of the test suite. - In create/response: always set - In update request: never',
  ),
  'skippedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
  ),
  'xmlSource?': FileReferenceSchema.describe(
    'If this test suite was parsed from XML, this is the URI where the original XML file is stored. Note: Multiple test suites can share the same xml_source Returns INVALID_ARGUMENT if the uri format is not supported. - In create/response: optional - In update request: never',
  ),
}).describe(
  'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
)

export type TestSuiteOverview = typeof TestSuiteOverviewSchema.infer

export const MergedResultSchema = type({
  'outcome?': OutcomeSchema.describe('Outcome of the resource'),
  'state?': type("'unknownState' | 'pending' | 'inProgress' | 'complete'").describe(
    'State of the resource',
  ),
  'testSuiteOverviews?': type(TestSuiteOverviewSchema)
    .array()
    .describe(
      'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
    ),
}).describe(
  'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
)

export type MergedResult = typeof MergedResultSchema.infer

export const ResultsStorageSchema = type({
  'resultsStoragePath?': FileReferenceSchema.describe('The root directory for test results.'),
  'xunitXmlFile?': FileReferenceSchema.describe('The path to the Xunit XML file.'),
}).describe('The storage for test results.')

export type ResultsStorage = typeof ResultsStorageSchema.infer

export const StepSummarySchema = type({}).describe(
  'Lightweight summary of a step within this execution.',
)

export type StepSummary = typeof StepSummarySchema.infer

export const ShardSummarySchema = type({
  'runs?': type(StepSummarySchema)
    .array()
    .describe(
      'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
    ),
  'shardResult?': MergedResultSchema.describe('Merged result of the shard.'),
}).describe('Result summary for a shard in an environment.')

export type ShardSummary = typeof ShardSummarySchema.infer

export const EnvironmentSchema = type({
  'completionTime?': TimestampSchema.describe(
    'Output only. The time when the Environment status was set to complete. This value will be set automatically when state transitions to COMPLETE.',
  ),
  'creationTime?': TimestampSchema.describe(
    'Output only. The time when the Environment was created.',
  ),
  'dimensionValue?': type(EnvironmentDimensionValueEntrySchema)
    .array()
    .describe(
      'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
    ),
  'displayName?': type('string').describe(
    'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
  ),
  'environmentId?': type('string').describe('Output only. An Environment id.'),
  'environmentResult?': MergedResultSchema.describe('Merged result of the environment.'),
  'executionId?': type('string').describe('Output only. An Execution id.'),
  'historyId?': type('string').describe('Output only. A History id.'),
  'projectId?': type('string').describe('Output only. A Project id.'),
  'resultsStorage?': ResultsStorageSchema.describe(
    'The location where output files are stored in the user bucket.',
  ),
  'shardSummaries?': type(ShardSummarySchema)
    .array()
    .describe(
      'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
    ),
}).describe(
  'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
)

export type Environment = typeof EnvironmentSchema.infer

export const MatrixDimensionDefinitionSchema = type({}).describe(
  'One dimension of the matrix of different runs of a step.',
)

export type MatrixDimensionDefinition = typeof MatrixDimensionDefinitionSchema.infer

export const IosAppInfoSchema = type({
  'name?': type('string').describe('The name of the app. Required'),
}).describe('iOS app information')

export type IosAppInfo = typeof IosAppInfoSchema.infer

export const IosRoboTestSchema = type({}).describe('A Robo test for an iOS application.')

export type IosRoboTest = typeof IosRoboTestSchema.infer

export const IosTestLoopSchema = type({
  'bundleId?': type('string').describe('Bundle ID of the app.'),
}).describe('A game loop test of an iOS application.')

export type IosTestLoop = typeof IosTestLoopSchema.infer

export const IosXcTestSchema = type({
  'bundleId?': type('string').describe('Bundle ID of the app.'),
  'xcodeVersion?': type('string').describe('Xcode version that the test was run with.'),
}).describe('A test of an iOS application that uses the XCTest framework.')

export type IosXcTest = typeof IosXcTestSchema.infer

export const IosTestSchema = type({
  'iosAppInfo?': IosAppInfoSchema.describe('Information about the application under test.'),
  'iosRoboTest?': IosRoboTestSchema.describe('An iOS Robo test.'),
  'iosTestLoop?': IosTestLoopSchema.describe('An iOS test loop.'),
  'iosXcTest?': IosXcTestSchema.describe('An iOS XCTest.'),
  'testTimeout?': DurationSchema.describe(
    'Max time a test is allowed to run before it is automatically cancelled.',
  ),
}).describe('A iOS mobile test specification')

export type IosTest = typeof IosTestSchema.infer

export const SpecificationSchema = type({
  'androidTest?': AndroidTestSchema.describe('An Android mobile test execution specification.'),
  'iosTest?': IosTestSchema.describe('An iOS mobile test execution specification.'),
}).describe('The details about how to run the execution.')

export type Specification = typeof SpecificationSchema.infer

export const ExecutionSchema = type({
  'completionTime?': TimestampSchema.describe(
    'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
  ),
  'creationTime?': TimestampSchema.describe(
    'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
  ),
  'dimensionDefinitions?': type(MatrixDimensionDefinitionSchema)
    .array()
    .describe(
      'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
    ),
  'executionId?': type('string').describe(
    'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
  ),
  'outcome?': OutcomeSchema.describe(
    'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
  ),
  'specification?': SpecificationSchema.describe(
    'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
  ),
  'state?': type("'unknownState' | 'pending' | 'inProgress' | 'complete'").describe(
    'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
  ),
  'testExecutionMatrixId?': type('string').describe(
    'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
  ),
}).describe(
  'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
)

export type Execution = typeof ExecutionSchema.infer

export const FailedToInstallSchema = type({}).describe('Failed to install the APK.')

export type FailedToInstall = typeof FailedToInstallSchema.infer

export const FatalExceptionSchema = type({
  'stackTrace?': StackTraceSchema.describe('The stack trace of the fatal exception. Optional.'),
}).describe('Additional details for a fatal exception.')

export type FatalException = typeof FatalExceptionSchema.infer

export const GraphicsStatsBucketSchema = type({
  'frameCount?': type('string').describe('Number of frames in the bucket.'),
  'renderMillis?': type('string').describe('Lower bound of render time in milliseconds.'),
})

export type GraphicsStatsBucket = typeof GraphicsStatsBucketSchema.infer

export const GraphicsStatsSchema = type({
  'buckets?': type(GraphicsStatsBucketSchema)
    .array()
    .describe(
      'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
    ),
  'highInputLatencyCount?': type('string').describe('Total "high input latency" events.'),
  'jankyFrames?': type('string').describe(
    'Total frames with slow render time. Should be <= total_frames.',
  ),
  'missedVsyncCount?': type('string').describe('Total "missed vsync" events.'),
  'p50Millis?': type('string').describe('50th percentile frame render time in milliseconds.'),
  'p90Millis?': type('string').describe('90th percentile frame render time in milliseconds.'),
  'p95Millis?': type('string').describe('95th percentile frame render time in milliseconds.'),
  'p99Millis?': type('string').describe('99th percentile frame render time in milliseconds.'),
  'slowBitmapUploadCount?': type('string').describe('Total "slow bitmap upload" events.'),
  'slowDrawCount?': type('string').describe('Total "slow draw" events.'),
  'slowUiThreadCount?': type('string').describe('Total "slow UI thread" events.'),
  'totalFrames?': type('string').describe('Total frames rendered by package.'),
}).describe(
  "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
)

export type GraphicsStats = typeof GraphicsStatsSchema.infer

export const HistorySchema = type({
  'displayName?': type('string').describe(
    'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
  ),
  'historyId?': type('string').describe(
    'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
  ),
  'name?': type('string').describe(
    'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
  ),
  'testPlatform?': type("'unknownPlatform' | 'android' | 'ios'").describe(
    'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
  ),
}).describe(
  'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
)

export type History = typeof HistorySchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const TestCaseReferenceSchema = type({
  'className?': type('string').describe('The name of the class.'),
  'name?': type('string').describe('The name of the test case. Required.'),
  'testSuiteName?': type('string').describe(
    'The name of the test suite to which this test case belongs.',
  ),
}).describe(
  'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
)

export type TestCaseReference = typeof TestCaseReferenceSchema.infer

export const ToolOutputReferenceSchema = type({
  'creationTime?': TimestampSchema.describe(
    'The creation time of the file. - In response: present if set by create/update request - In create/update request: optional',
  ),
  'output?': FileReferenceSchema.describe(
    'A FileReference to an output file. - In response: always set - In create/update request: always set',
  ),
  'testCase?': TestCaseReferenceSchema.describe(
    'The test case to which this output file belongs. - In response: present if set by create/update request - In create/update request: optional',
  ),
}).describe('A reference to a ToolExecution output file.')

export type ToolOutputReference = typeof ToolOutputReferenceSchema.infer

export const ThumbnailSchema = type({
  'contentType?': type('string').describe(
    'The thumbnail\'s content type, i.e. "image/png". Always set.',
  ),
  'data?': type('string').describe(
    'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
  ),
  'heightPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the thumbnail, in pixels. Always set.',
  ),
  'widthPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the thumbnail, in pixels. Always set.',
  ),
}).describe('A single thumbnail, with its size and format.')

export type Thumbnail = typeof ThumbnailSchema.infer

export const ImageSchema = type({
  'error?': StatusSchema.describe('An error explaining why the thumbnail could not be rendered.'),
  'sourceImage?': ToolOutputReferenceSchema.describe(
    'A reference to the full-size, original image. This is the same as the tool_outputs entry for the image under its Step. Always set.',
  ),
  'stepId?': type('string').describe('The step to which the image is attached. Always set.'),
  'thumbnail?': ThumbnailSchema.describe('The thumbnail.'),
}).describe('An image, with a link to the main image and a thumbnail.')

export type Image = typeof ImageSchema.infer

export const InAppPurchasesFoundSchema = type({
  'inAppPurchasesFlowsExplored?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
  ),
  'inAppPurchasesFlowsStarted?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of in-app purchases flows started.'),
}).describe('Additional details of in-app purchases encountered during the crawl.')

export type InAppPurchasesFound = typeof InAppPurchasesFoundSchema.infer

export const IndividualOutcomeSchema = type({
  'multistepNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
  ),
  'outcomeSummary?': "'unset' | 'success' | 'failure' | 'inconclusive' | 'skipped' | 'flaky'",
  'runDuration?': DurationSchema.describe('How long it took for this step to run.'),
  'stepId?': 'string',
}).describe(
  'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
)

export type IndividualOutcome = typeof IndividualOutcomeSchema.infer

export const InsufficientCoverageSchema = type({}).describe(
  'A warning that Robo did not crawl potentially important parts of the app.',
)

export type InsufficientCoverage = typeof InsufficientCoverageSchema.infer

export const IosAppCrashedSchema = type({
  'stackTrace?': StackTraceSchema.describe('The stack trace, if one is available. Optional.'),
}).describe('Additional details for an iOS app crash.')

export type IosAppCrashed = typeof IosAppCrashedSchema.infer

export const LauncherActivityNotFoundSchema = type({}).describe(
  'Failed to find the launcher activity of an app.',
)

export type LauncherActivityNotFound = typeof LauncherActivityNotFoundSchema.infer

export const ListEnvironmentsResponseSchema = type({
  'environments?': type(EnvironmentSchema).array().describe('Environments. Always set.'),
  'executionId?': type('string').describe('A Execution id Always set.'),
  'historyId?': type('string').describe('A History id. Always set.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
  ),
  'projectId?': type('string').describe('A Project id. Always set.'),
}).describe('Response message for EnvironmentService.ListEnvironments.')

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponseSchema.infer

export const ListExecutionsResponseSchema = type({
  'executions?': type(ExecutionSchema).array().describe('Executions. Always set.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
  ),
})

export type ListExecutionsResponse = typeof ListExecutionsResponseSchema.infer

export const ListHistoriesResponseSchema = type({
  'histories?': type(HistorySchema).array().describe('Histories.'),
  'nextPageToken?': type('string').describe(
    'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
  ),
}).describe('Response message for HistoryService.List')

export type ListHistoriesResponse = typeof ListHistoriesResponseSchema.infer

export const PerfSampleSeriesSchema = type({
  'basicPerfSampleSeries?': BasicPerfSampleSeriesSchema.describe(
    'Basic series represented by a line chart',
  ),
  'executionId?': type('string').describe('A tool results execution ID. @OutputOnly'),
  'historyId?': type('string').describe('A tool results history ID. @OutputOnly'),
  'projectId?': type('string').describe('The cloud project @OutputOnly'),
  'sampleSeriesId?': type('string').describe('A sample series id @OutputOnly'),
  'stepId?': type('string').describe('A tool results step ID. @OutputOnly'),
}).describe('Resource representing a collection of performance samples (or data points)')

export type PerfSampleSeries = typeof PerfSampleSeriesSchema.infer

export const ListPerfSampleSeriesResponseSchema = type({
  'perfSampleSeries?': type(PerfSampleSeriesSchema)
    .array()
    .describe('The resulting PerfSampleSeries sorted by id'),
})

export type ListPerfSampleSeriesResponse = typeof ListPerfSampleSeriesResponseSchema.infer

export const ListPerfSamplesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
  ),
  'perfSamples?': type(PerfSampleSchema).array(),
})

export type ListPerfSamplesResponse = typeof ListPerfSamplesResponseSchema.infer

export const ScreenSchema = type({
  'fileReference?': type('string').describe('File reference of the png file. Required.'),
  'locale?': type('string').describe(
    'Locale of the device that the screenshot was taken on. Required.',
  ),
  'model?': type('string').describe(
    'Model of the device that the screenshot was taken on. Required.',
  ),
  'version?': type('string').describe(
    'OS version of the device that the screenshot was taken on. Required.',
  ),
})

export type Screen = typeof ScreenSchema.infer

export const ScreenshotClusterSchema = type({
  'activity?': type('string').describe(
    'A string that describes the activity of every screen in the cluster.',
  ),
  'clusterId?': type('string').describe('A unique identifier for the cluster. @OutputOnly'),
  'keyScreen?': ScreenSchema.describe(
    'A singular screen that represents the cluster as a whole. This screen will act as the "cover" of the entire cluster. When users look at the clusters, only the key screen from each cluster will be shown. Which screen is the key screen is determined by the ClusteringAlgorithm',
  ),
  'screens?': type(ScreenSchema).array().describe('Full list of screens.'),
})

export type ScreenshotCluster = typeof ScreenshotClusterSchema.infer

export const ListScreenshotClustersResponseSchema = type({
  'clusters?': type(ScreenshotClusterSchema)
    .array()
    .describe('The set of clusters associated with an execution Always set'),
})

export type ListScreenshotClustersResponse = typeof ListScreenshotClustersResponseSchema.infer

export const SafeHtmlProtoSchema = type({
  'privateDoNotAccessOrElseSafeHtmlWrappedValue?': type('string').describe(
    'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
  ),
}).describe(
  "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
)

export type SafeHtmlProto = typeof SafeHtmlProtoSchema.infer

export const RegionProtoSchema = type({
  'heightPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height, in pixels. Always set.',
  ),
  'leftPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The left side of the rectangle, in pixels. Always set.',
  ),
  'topPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The top of the rectangle, in pixels. Always set.',
  ),
  'widthPx?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width, in pixels. Always set.',
  ),
}).describe('A rectangular region.')

export type RegionProto = typeof RegionProtoSchema.infer

export const SuggestionProtoSchema = type({
  'helpUrl?': type('string').describe(
    'Reference to a help center article concerning this type of suggestion. Always set.',
  ),
  'longMessage?': SafeHtmlProtoSchema.describe(
    "Message, in the user's language, explaining the suggestion, which may contain markup. Always set.",
  ),
  'priority?': type("'unknownPriority' | 'error' | 'warning' | 'info'").describe(
    'Relative importance of a suggestion. Always set.',
  ),
  'pseudoResourceId?': type('string').describe(
    'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
  ),
  'region?': RegionProtoSchema.describe(
    'Region within the screenshot that is relevant to this suggestion. Optional.',
  ),
  'resourceName?': type('string').describe(
    'Reference to a view element, identified by its resource name, if it has one.',
  ),
  'screenId?': type('string').describe(
    'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
  ),
  'secondaryPriority?': type('number').describe(
    'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
  ),
  'shortMessage?': SafeHtmlProtoSchema.describe(
    "Concise message, in the user's language, representing the suggestion, which may contain markup. Always set.",
  ),
  'title?': type('string').describe(
    "General title for the suggestion, in the user's language, without markup. Always set.",
  ),
})

export type SuggestionProto = typeof SuggestionProtoSchema.infer

export const SuggestionClusterProtoSchema = type({
  'category?': type(
    "'unknownCategory' | 'contentLabeling' | 'touchTargetSize' | 'lowContrast' | 'implementation'",
  ).describe('Category in which these types of suggestions should appear. Always set.'),
  'suggestions?': type(SuggestionProtoSchema)
    .array()
    .describe(
      'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
    ),
}).describe(
  "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
)

export type SuggestionClusterProto = typeof SuggestionClusterProtoSchema.infer

export const ListStepAccessibilityClustersResponseSchema = type({
  'clusters?': type(SuggestionClusterProtoSchema)
    .array()
    .describe(
      'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
    ),
  'name?': type('string').describe(
    'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
  ),
}).describe('Response message for AccessibilityService.ListStepAccessibilityClusters.')

export type ListStepAccessibilityClustersResponse =
  typeof ListStepAccessibilityClustersResponseSchema.infer

export const ListStepThumbnailsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
  ),
  'thumbnails?': type(ImageSchema)
    .array()
    .describe(
      'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
    ),
}).describe('A response containing the thumbnails in a step.')

export type ListStepThumbnailsResponse = typeof ListStepThumbnailsResponseSchema.infer

export const StepDimensionValueEntrySchema = type({ 'key?': 'string', 'value?': 'string' })

export type StepDimensionValueEntry = typeof StepDimensionValueEntrySchema.infer

export const StepLabelsEntrySchema = type({ 'key?': 'string', 'value?': 'string' })

export type StepLabelsEntry = typeof StepLabelsEntrySchema.infer

export const PrimaryStepSchema = type({
  'individualOutcome?': type(IndividualOutcomeSchema)
    .array()
    .describe('Step Id and outcome of each individual step.'),
  'rollUp?': type(
    "'unset' | 'success' | 'failure' | 'inconclusive' | 'skipped' | 'flaky'",
  ).describe(
    'Rollup test status of multiple steps that were run with the same configuration as a group.',
  ),
}).describe(
  'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
)

export type PrimaryStep = typeof PrimaryStepSchema.infer

export const MultiStepSchema = type({
  'multistepNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
  ),
  'primaryStep?': PrimaryStepSchema.describe('Present if it is a primary (original) step.'),
  'primaryStepId?': type('string').describe(
    'Step Id of the primary (original) step, which might be this step.',
  ),
}).describe('Details when multiple steps are run with the same configuration as a group.')

export type MultiStep = typeof MultiStepSchema.infer

export const TestIssueSchema = type({
  'category?': type("'unspecifiedCategory' | 'common' | 'robo'").describe(
    'Category of issue. Required.',
  ),
  'errorMessage?': type('string').describe(
    'A brief human-readable message describing the issue. Required.',
  ),
  'severity?': type(
    "'unspecifiedSeverity' | 'info' | 'suggestion' | 'warning' | 'severe'",
  ).describe('Severity of issue. Required.'),
  'stackTrace?': StackTraceSchema.describe(
    'Deprecated in favor of stack trace fields inside specific warnings.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Type of issue. Required.'),
  'warning?': AnySchema.describe(
    'Warning message with additional details of the issue. Should always be a message from com.google.devtools.toolresults.v1.warnings',
  ),
}).describe('An issue detected occurring during a test execution.')

export type TestIssue = typeof TestIssueSchema.infer

export const TestTimingSchema = type({
  'testProcessDuration?': DurationSchema.describe(
    'How long it took to run the test process. - In response: present if previously set. - In create/update request: optional',
  ),
}).describe('Testing timing break down to know phases.')

export type TestTiming = typeof TestTimingSchema.infer

export const ToolExitCodeSchema = type({
  'number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
  ),
}).describe('Exit code from a tool execution.')

export type ToolExitCode = typeof ToolExitCodeSchema.infer

export const ToolExecutionSchema = type({
  'commandLineArguments?': type('string[]').describe(
    'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
  ),
  'exitCode?': ToolExitCodeSchema.describe(
    'Tool execution exit code. This field will be set once the tool has exited. - In response: present if set by create/update request - In create request: optional - In update request: optional, a FAILED_PRECONDITION error will be returned if an exit_code is already set.',
  ),
  'toolLogs?': type(FileReferenceSchema)
    .array()
    .describe(
      'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
    ),
  'toolOutputs?': type(ToolOutputReferenceSchema)
    .array()
    .describe(
      'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
    ),
}).describe(
  'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
)

export type ToolExecution = typeof ToolExecutionSchema.infer

export const TestExecutionStepSchema = type({
  'testIssues?': type(TestIssueSchema)
    .array()
    .describe(
      'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
    ),
  'testSuiteOverviews?': type(TestSuiteOverviewSchema)
    .array()
    .describe(
      'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
    ),
  'testTiming?': TestTimingSchema.describe(
    'The timing break down of the test execution. - In response: present if set by create or update - In create/update request: optional',
  ),
  'toolExecution?': ToolExecutionSchema.describe(
    'Represents the execution of the test runner. The exit code of this tool will be used to determine if the test passed. - In response: always set - In create/update request: optional',
  ),
}).describe(
  "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
)

export type TestExecutionStep = typeof TestExecutionStepSchema.infer

export const ToolExecutionStepSchema = type({
  'toolExecution?': ToolExecutionSchema.describe(
    'A Tool execution. - In response: present if set by create/update request - In create/update request: optional',
  ),
}).describe(
  'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
)

export type ToolExecutionStep = typeof ToolExecutionStepSchema.infer

export const StepSchema = type({
  'completionTime?': TimestampSchema.describe(
    'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
  ),
  'creationTime?': TimestampSchema.describe(
    'The time when the step was created. - In response: always set - In create/update request: never set',
  ),
  'description?': type('string').describe(
    'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
  ),
  'deviceUsageDuration?': DurationSchema.describe(
    "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
  ),
  'dimensionValue?': type(StepDimensionValueEntrySchema)
    .array()
    .describe(
      "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
    ),
  'hasImages?': type('boolean').describe(
    'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
  ),
  'labels?': type(StepLabelsEntrySchema)
    .array()
    .describe(
      "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
    ),
  'multiStep?': MultiStepSchema.describe(
    "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
  ),
  'name?': type('string').describe(
    'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
  ),
  'outcome?': OutcomeSchema.describe(
    'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
  ),
  'runDuration?': DurationSchema.describe(
    'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
  ),
  'state?': type("'unknownState' | 'pending' | 'inProgress' | 'complete'").describe(
    'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
  ),
  'stepId?': type('string').describe(
    'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
  ),
  'testExecutionStep?': TestExecutionStepSchema.describe('An execution of a test runner.'),
  'toolExecutionStep?': ToolExecutionStepSchema.describe(
    "An execution of a tool (used for steps we don't explicitly support).",
  ),
}).describe(
  "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
)

export type Step = typeof StepSchema.infer

export const ListStepsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
  ),
  'steps?': type(StepSchema).array().describe('Steps.'),
}).describe('Response message for StepService.List.')

export type ListStepsResponse = typeof ListStepsResponseSchema.infer

export const TestCaseSchema = type({
  'elapsedTime?': DurationSchema.describe('The elapsed run time of the test case. Required.'),
  'endTime?': TimestampSchema.describe('The end time of the test case.'),
  'skippedMessage?': type('string').describe(
    'Why the test case was skipped. Present only for skipped test case',
  ),
  'stackTraces?': type(StackTraceSchema)
    .array()
    .describe(
      'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
    ),
  'startTime?': TimestampSchema.describe('The start time of the test case.'),
  'status?': type("'passed' | 'failed' | 'error' | 'skipped' | 'flaky'").describe(
    'The status of the test case. Required.',
  ),
  'testCaseId?': type('string').describe('A unique identifier within a Step for this Test Case.'),
  'testCaseReference?': TestCaseReferenceSchema.describe(
    'Test case reference, e.g. name, class name and test suite name. Required.',
  ),
  'toolOutputs?': type(ToolOutputReferenceSchema)
    .array()
    .describe('References to opaque files of any format output by the tool execution. @OutputOnly'),
})

export type TestCase = typeof TestCaseSchema.infer

export const ListTestCasesResponseSchema = type({
  'nextPageToken?': 'string',
  'testCases?': type(TestCaseSchema).array().describe('List of test cases.'),
}).describe('Response message for StepService.ListTestCases.')

export type ListTestCasesResponse = typeof ListTestCasesResponseSchema.infer

export const LogcatCollectionErrorSchema = type({}).describe(
  'A warning that there were issues in logcat collection.',
)

export type LogcatCollectionError = typeof LogcatCollectionErrorSchema.infer

export const MemoryInfoSchema = type({
  'memoryCapInKibibyte?': type('string').describe(
    'Maximum memory that can be allocated to the process in KiB',
  ),
  'memoryTotalInKibibyte?': type('string').describe('Total memory available on the device in KiB'),
})

export type MemoryInfo = typeof MemoryInfoSchema.infer

export const NativeCrashSchema = type({
  'stackTrace?': StackTraceSchema.describe('The stack trace of the native crash. Optional.'),
}).describe('Additional details for a native crash.')

export type NativeCrash = typeof NativeCrashSchema.infer

export const PendingGoogleUpdateInsightSchema = type({
  'nameOfGoogleLibrary?': type('string').describe(
    'The name of the Google-provided library with the non-SDK API dependency.',
  ),
}).describe(
  'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
)

export type PendingGoogleUpdateInsight = typeof PendingGoogleUpdateInsightSchema.infer

export const UpgradeInsightSchema = type({
  'packageName?': type('string').describe('The name of the package to be upgraded.'),
  'upgradeToVersion?': type('string').describe(
    'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
  ),
}).describe(
  'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
)

export type UpgradeInsight = typeof UpgradeInsightSchema.infer

export const NonSdkApiInsightSchema = type({
  'exampleTraceMessages?': type('string[]').describe(
    'Optional sample stack traces, for which this insight applies (there should be at least one).',
  ),
  'matcherId?': type('string').describe(
    'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
  ),
  'pendingGoogleUpdateInsight?': PendingGoogleUpdateInsightSchema.describe(
    'An insight indicating that the hidden API usage originates from a Google-provided library.',
  ),
  'upgradeInsight?': UpgradeInsightSchema.describe(
    'An insight indicating that the hidden API usage originates from the use of a library that needs to be upgraded.',
  ),
}).describe('Non-SDK API insights (to address debugging solutions).')

export type NonSdkApiInsight = typeof NonSdkApiInsightSchema.infer

export const NonSdkApiSchema = type({
  'apiSignature?': type('string').describe('The signature of the Non-SDK API'),
  'exampleStackTraces?': type('string[]').describe(
    'Example stack traces of this API being called.',
  ),
  'insights?': type(NonSdkApiInsightSchema)
    .array()
    .describe('Optional debugging insights for non-SDK API violations.'),
  'invocationCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of times this API was observed to have been called.',
  ),
  'list?': type(
    "'NONE' | 'WHITE' | 'BLACK' | 'GREY' | 'GREY_MAX_O' | 'GREY_MAX_P' | 'GREY_MAX_Q' | 'GREY_MAX_R'",
  ).describe('Which list this API appears on'),
}).describe(
  'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
)

export type NonSdkApi = typeof NonSdkApiSchema.infer

export const NonSdkApiUsageViolationSchema = type({
  'apiSignatures?': type('string[]').describe("Signatures of a subset of those hidden API's."),
  'uniqueApis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Total number of unique hidden API's accessed.",
  ),
}).describe('Additional details for a non-sdk API usage violation.')

export type NonSdkApiUsageViolation = typeof NonSdkApiUsageViolationSchema.infer

export const NonSdkApiUsageViolationReportSchema = type({
  'exampleApis?': type(NonSdkApiSchema).array().describe('Examples of the detected API usages.'),
  'minSdkVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum API level required for the application to run.',
  ),
  'targetSdkVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Specifies the API Level on which the application is designed to run.'),
  'uniqueApis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Total number of unique Non-SDK API's accessed.",
  ),
}).describe('Contains a summary and examples of non-sdk API usage violations.')

export type NonSdkApiUsageViolationReport = typeof NonSdkApiUsageViolationReportSchema.infer

export const OverlappingUIElementsSchema = type({
  'resourceName?': type('string[]').describe('Resource names of the overlapping screen elements'),
  'screenId?': type('string').describe('The screen id of the elements'),
}).describe(
  'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
)

export type OverlappingUIElements = typeof OverlappingUIElementsSchema.infer

export const PerfEnvironmentSchema = type({
  'cpuInfo?': CPUInfoSchema.describe('CPU related environment info'),
  'memoryInfo?': MemoryInfoSchema.describe('Memory related environment info'),
}).describe('Encapsulates performance environment info')

export type PerfEnvironment = typeof PerfEnvironmentSchema.infer

export const PerfMetricsSummarySchema = type({
  'appStartTime?': AppStartTimeSchema,
  'executionId?': type('string').describe('A tool results execution ID. @OutputOnly'),
  'graphicsStats?': GraphicsStatsSchema.describe(
    'Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.',
  ),
  'historyId?': type('string').describe('A tool results history ID. @OutputOnly'),
  'perfEnvironment?': PerfEnvironmentSchema.describe(
    'Describes the environment in which the performance metrics were collected',
  ),
  'perfMetrics?': type("'perfMetricTypeUnspecified' | 'memory' | 'cpu' | 'network' | 'graphics'")
    .array()
    .describe('Set of resource collected'),
  'projectId?': type('string').describe('The cloud project @OutputOnly'),
  'stepId?': type('string').describe('A tool results step ID. @OutputOnly'),
}).describe('A summary of perf metrics collected and performance environment info')

export type PerfMetricsSummary = typeof PerfMetricsSummarySchema.infer

export const PerformedGoogleLoginSchema = type({}).describe(
  'A notification that Robo signed in with Google.',
)

export type PerformedGoogleLogin = typeof PerformedGoogleLoginSchema.infer

export const PerformedMonkeyActionsSchema = type({
  'totalActions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of monkey actions performed during the crawl.',
  ),
}).describe('A notification that Robo performed some monkey actions.')

export type PerformedMonkeyActions = typeof PerformedMonkeyActionsSchema.infer

export const ProjectSettingsSchema = type({
  'defaultBucket?': type('string').describe(
    'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
  ),
  'name?': type('string').describe(
    "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
  ),
}).describe('Per-project settings for the Tool Results service.')

export type ProjectSettings = typeof ProjectSettingsSchema.infer

export const PublishXunitXmlFilesRequestSchema = type({
  'xunitXmlFiles?': type(FileReferenceSchema)
    .array()
    .describe(
      'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
    ),
}).describe('Request message for StepService.PublishXunitXmlFiles.')

export type PublishXunitXmlFilesRequest = typeof PublishXunitXmlFilesRequestSchema.infer

export const RoboScriptExecutionSchema = type({
  'successfulActions?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of Robo script actions executed successfully.'),
  'totalActions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of actions in the Robo script.',
  ),
}).describe('Execution stats for a user-provided Robo script.')

export type RoboScriptExecution = typeof RoboScriptExecutionSchema.infer

export const StartActivityNotFoundSchema = type({ 'action?': 'string', 'uri?': 'string' }).describe(
  'User provided intent failed to resolve to an activity.',
)

export type StartActivityNotFound = typeof StartActivityNotFoundSchema.infer

export const UIElementTooDeepSchema = type({
  'depth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The depth of the screen element',
  ),
  'screenId?': type('string').describe('The screen id of the element'),
  'screenStateId?': type('string').describe('The screen state id of the element'),
}).describe('A warning that the screen hierarchy is deeper than the recommended threshold.')

export type UIElementTooDeep = typeof UIElementTooDeepSchema.infer

export const UnspecifiedWarningSchema = type({}).describe('Default unspecified warning.')

export type UnspecifiedWarning = typeof UnspecifiedWarningSchema.infer

export const UnusedRoboDirectiveSchema = type({
  'resourceName?': type('string').describe('The name of the resource that was unused.'),
}).describe('Additional details of an unused robodirective.')

export type UnusedRoboDirective = typeof UnusedRoboDirectiveSchema.infer

export const UsedRoboDirectiveSchema = type({
  'resourceName?': type('string').describe('The name of the resource that was used.'),
}).describe('Additional details of a used Robo directive.')

export type UsedRoboDirective = typeof UsedRoboDirectiveSchema.infer

export const UsedRoboIgnoreDirectiveSchema = type({
  'resourceName?': type('string').describe('The name of the resource that was ignored.'),
}).describe(
  'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
)

export type UsedRoboIgnoreDirective = typeof UsedRoboIgnoreDirectiveSchema.infer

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
      'filterByName?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHistoriesResponseSchema['~standard'] },
})

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHandler = defineHandler({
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
  json: { '~standard': HistorySchema['~standard'] },
  response: { '~standard': HistorySchema['~standard'] },
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', historyId: 'string' })['~standard'] },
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
  response: { '~standard': HistorySchema['~standard'] },
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', historyId: 'string' })['~standard'] },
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListExecutionsResponseSchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', historyId: 'string' })['~standard'] },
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
    json: { '~standard': ExecutionSchema['~standard'] },
    response: { '~standard': ExecutionSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
      })['~standard'],
    },
    response: { '~standard': ExecutionSchema['~standard'] },
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
        'requestId?': 'string',
      })['~standard'],
    },
    json: { '~standard': ExecutionSchema['~standard'] },
    response: { '~standard': ExecutionSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
      })['~standard'],
    },
    response: { '~standard': ListScreenshotClustersResponseSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        clusterId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': ScreenshotClusterSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListEnvironmentsResponseSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        environmentId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': EnvironmentSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListStepsResponseSchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', historyId: 'string', executionId: 'string' })[
        '~standard'
      ],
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
        'requestId?': 'string',
      })['~standard'],
    },
    json: { '~standard': StepSchema['~standard'] },
    response: { '~standard': StepSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': StepSchema['~standard'] },
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
        'requestId?': 'string',
      })['~standard'],
    },
    json: { '~standard': StepSchema['~standard'] },
    response: { '~standard': StepSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': PerfMetricsSummarySchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
      })['~standard'],
    },
    json: { '~standard': PerfMetricsSummarySchema['~standard'] },
    response: { '~standard': PerfMetricsSummarySchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
        'filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'perfMetricTypeUnspecified' | 'memory' | 'cpu' | 'network' | 'graphics'").array(),
        ),
      })['~standard'],
    },
    response: { '~standard': ListPerfSampleSeriesResponseSchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
      })['~standard'],
    },
    json: { '~standard': PerfSampleSeriesSchema['~standard'] },
    response: { '~standard': PerfSampleSeriesSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
        sampleSeriesId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': PerfSampleSeriesSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
        sampleSeriesId: 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListPerfSamplesResponseSchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
        sampleSeriesId: 'string',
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
      })['~standard'],
    },
    json: { '~standard': BatchCreatePerfSamplesRequestSchema['~standard'] },
    response: { '~standard': BatchCreatePerfSamplesResponseSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListTestCasesResponseSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
        testCaseId: 'string',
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
      })['~standard'],
    },
    response: { '~standard': TestCaseSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListStepThumbnailsResponseSchema['~standard'] },
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFilesHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        historyId: 'string',
        executionId: 'string',
        stepId: 'string',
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
      })['~standard'],
    },
    json: { '~standard': PublishXunitXmlFilesRequestSchema['~standard'] },
    response: { '~standard': StepSchema['~standard'] },
  })

export const getToolresultsV1beta3ProjectsProjectIdSettingsHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': ProjectSettingsSchema['~standard'] },
})

export const postToolresultsV1beta3ProjectsProjectIdInitializeSettingsHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': ProjectSettingsSchema['~standard'] },
})

export const getToolresultsV1beta3NameAccessibilityClustersHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'locale?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStepAccessibilityClustersResponseSchema['~standard'] },
})
