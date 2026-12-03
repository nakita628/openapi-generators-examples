import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StackTraceSchema = v.pipe(
  v.partial(
    v.object({ exception: v.pipe(v.string(), v.description('The stack trace message. Required')) }),
  ),
  v.description('A stacktrace.'),
)

export type StackTrace = v.InferOutput<typeof StackTraceSchema>

export const ANRSchema = v.pipe(
  v.partial(
    v.object({
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('The stack trace of the ANR crash. Optional.'),
      ),
    }),
  ),
  v.description('Additional details for an ANR crash.'),
)

export type ANR = v.InferOutput<typeof ANRSchema>

export const AndroidAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the app. Optional')),
      packageName: v.pipe(v.string(), v.description('The package name of the app. Required.')),
      versionCode: v.pipe(
        v.string(),
        v.description('The internal version code of the app. Optional.'),
      ),
      versionName: v.pipe(v.string(), v.description('The version name of the app. Optional.')),
    }),
  ),
  v.description('Android app information.'),
)

export type AndroidAppInfo = v.InferOutput<typeof AndroidAppInfoSchema>

export const AndroidInstrumentationTestSchema = v.pipe(
  v.partial(
    v.object({
      testPackageId: v.pipe(
        v.string(),
        v.description('The java package for the test to be executed. Required'),
      ),
      testRunnerClass: v.pipe(
        v.string(),
        v.description('The InstrumentationTestRunner class. Required'),
      ),
      testTargets: v.pipe(
        v.array(v.string()),
        v.description(
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
        ),
      ),
      useOrchestrator: v.pipe(
        v.boolean(),
        v.description(
          'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
        ),
      ),
    }),
  ),
  v.description(
    'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
  ),
)

export type AndroidInstrumentationTest = v.InferOutput<typeof AndroidInstrumentationTestSchema>

export const AndroidRoboTestSchema = v.pipe(
  v.partial(
    v.object({
      appInitialActivity: v.pipe(
        v.string(),
        v.description('The initial activity that should be used to start the app. Optional'),
      ),
      bootstrapPackageId: v.pipe(
        v.string(),
        v.description('The java package for the bootstrap. Optional'),
      ),
      bootstrapRunnerClass: v.pipe(
        v.string(),
        v.description('The runner class for the bootstrap. Optional'),
      ),
      maxDepth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The max depth of the traversal stack Robo can explore. Optional'),
      ),
      maxSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
        ),
      ),
    }),
  ),
  v.description(
    'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
  ),
)

export type AndroidRoboTest = v.InferOutput<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
  ),
)

export type AndroidTestLoop = v.InferOutput<typeof AndroidTestLoopSchema>

export const DurationSchema = v.pipe(
  v.partial(
    v.object({
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
        ),
      ),
      seconds: v.pipe(
        v.string(),
        v.description(
          'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
        ),
      ),
    }),
  ),
  v.description(
    ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
  ),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const AndroidTestSchema = v.pipe(
  v.partial(
    v.object({
      androidAppInfo: v.pipe(
        AndroidAppInfoSchema,
        v.description('Information about the application under test.'),
      ),
      androidInstrumentationTest: v.pipe(
        AndroidInstrumentationTestSchema,
        v.description('An Android instrumentation test.'),
      ),
      androidRoboTest: v.pipe(AndroidRoboTestSchema, v.description('An Android robo test.')),
      androidTestLoop: v.pipe(AndroidTestLoopSchema, v.description('An Android test loop.')),
      testTimeout: v.pipe(
        DurationSchema,
        v.description('Max time a test is allowed to run before it is automatically cancelled.'),
      ),
    }),
  ),
  v.description('An Android mobile test specification.'),
)

export type AndroidTest = v.InferOutput<typeof AndroidTestSchema>

export const AnySchema = v.pipe(
  v.partial(
    v.object({
      typeUrl: v.pipe(
        v.string(),
        v.description(
          'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('Must be a valid serialized protocol buffer of the above specified type.'),
      ),
    }),
  ),
  v.description(
    ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
  ),
)

export type Any = v.InferOutput<typeof AnySchema>

export const AppStartTimeSchema = v.partial(
  v.object({
    fullyDrawnTime: v.pipe(
      DurationSchema,
      v.description(
        'Optional. The time from app start to reaching the developer-reported "fully drawn" time. This is only stored if the app includes a call to Activity.reportFullyDrawn(). See https://developer.android.com/topic/performance/launch-time.html#time-full',
      ),
    ),
    initialDisplayTime: v.pipe(
      DurationSchema,
      v.description(
        'The time from app start to the first displayed activity being drawn, as reported in Logcat. See https://developer.android.com/topic/performance/launch-time.html#time-initial',
      ),
    ),
  }),
)

export type AppStartTime = v.InferOutput<typeof AppStartTimeSchema>

export const AvailableDeepLinksSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A suggestion to use deep links for a Robo run.'),
)

export type AvailableDeepLinks = v.InferOutput<typeof AvailableDeepLinksSchema>

export const BasicPerfSampleSeriesSchema = v.pipe(
  v.partial(
    v.object({
      perfMetricType: v.picklist([
        'perfMetricTypeUnspecified',
        'memory',
        'cpu',
        'network',
        'graphics',
      ]),
      perfUnit: v.picklist([
        'perfUnitUnspecified',
        'kibibyte',
        'percent',
        'bytesPerSecond',
        'framesPerSecond',
        'byte',
      ]),
      sampleSeriesLabel: v.picklist([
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
    }),
  ),
  v.description('Encapsulates the metadata for basic sample series represented by a line chart'),
)

export type BasicPerfSampleSeries = v.InferOutput<typeof BasicPerfSampleSeriesSchema>

export const TimestampSchema = v.pipe(
  v.partial(
    v.object({
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
        ),
      ),
      seconds: v.pipe(
        v.string(),
        v.description(
          'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PerfSampleSchema = v.pipe(
  v.partial(
    v.object({
      sampleTime: v.pipe(TimestampSchema, v.description('Timestamp of collection.')),
      value: v.pipe(v.number(), v.description('Value observed')),
    }),
  ),
  v.description('Resource representing a single performance measure or data point'),
)

export type PerfSample = v.InferOutput<typeof PerfSampleSchema>

export const BatchCreatePerfSamplesRequestSchema = v.pipe(
  v.partial(
    v.object({
      perfSamples: v.pipe(
        v.array(PerfSampleSchema),
        v.description('The set of PerfSamples to create should not include existing timestamps'),
      ),
    }),
  ),
  v.description(
    'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
  ),
)

export type BatchCreatePerfSamplesRequest = v.InferOutput<
  typeof BatchCreatePerfSamplesRequestSchema
>

export const BatchCreatePerfSamplesResponseSchema = v.partial(
  v.object({ perfSamples: v.array(PerfSampleSchema) }),
)

export type BatchCreatePerfSamplesResponse = v.InferOutput<
  typeof BatchCreatePerfSamplesResponseSchema
>

export const BlankScreenSchema = v.pipe(
  v.partial(
    v.object({ screenId: v.pipe(v.string(), v.description('The screen id of the element')) }),
  ),
  v.description(
    'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
  ),
)

export type BlankScreen = v.InferOutput<typeof BlankScreenSchema>

export const CPUInfoSchema = v.partial(
  v.object({
    cpuProcessor: v.pipe(
      v.string(),
      v.description("description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'"),
    ),
    cpuSpeedInGhz: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('the CPU clock speed in GHz'),
    ),
    numberOfCores: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('the number of CPU cores'),
    ),
  }),
)

export type CPUInfo = v.InferOutput<typeof CPUInfoSchema>

export const CrashDialogErrorSchema = v.pipe(
  v.partial(
    v.object({
      crashPackage: v.pipe(
        v.string(),
        v.description('The name of the package that caused the dialog.'),
      ),
    }),
  ),
  v.description('Crash dialog was detected during the test execution'),
)

export type CrashDialogError = v.InferOutput<typeof CrashDialogErrorSchema>

export const DetectedAppSplashScreenSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
  ),
)

export type DetectedAppSplashScreen = v.InferOutput<typeof DetectedAppSplashScreenSchema>

export const DeviceOutOfMemorySchema = v.pipe(
  v.partial(v.object({})),
  v.description('A warning that device ran out of memory'),
)

export type DeviceOutOfMemory = v.InferOutput<typeof DeviceOutOfMemorySchema>

export const EncounteredLoginScreenSchema = v.pipe(
  v.partial(
    v.object({
      distinctScreens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of encountered distinct login screens.'),
      ),
      screenIds: v.pipe(v.array(v.string()), v.description('Subset of login screens.')),
    }),
  ),
  v.description('Additional details about encountered login screens.'),
)

export type EncounteredLoginScreen = v.InferOutput<typeof EncounteredLoginScreenSchema>

export const EncounteredNonAndroidUiWidgetScreenSchema = v.pipe(
  v.partial(
    v.object({
      distinctScreens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of encountered distinct screens with non Android UI widgets.'),
      ),
      screenIds: v.pipe(
        v.array(v.string()),
        v.description('Subset of screens which contain non Android UI widgets.'),
      ),
    }),
  ),
  v.description(
    'Additional details about encountered screens with elements that are not Android UI widgets.',
  ),
)

export type EncounteredNonAndroidUiWidgetScreen = v.InferOutput<
  typeof EncounteredNonAndroidUiWidgetScreenSchema
>

export const EnvironmentDimensionValueEntrySchema = v.partial(
  v.object({ key: v.string(), value: v.string() }),
)

export type EnvironmentDimensionValueEntry = v.InferOutput<
  typeof EnvironmentDimensionValueEntrySchema
>

export const FailureDetailSchema = v.pipe(
  v.partial(
    v.object({
      crashed: v.pipe(
        v.boolean(),
        v.description('If the failure was severe because the system (app) under test crashed.'),
      ),
      deviceOutOfMemory: v.pipe(
        v.boolean(),
        v.description('If the device ran out of memory during a test, causing the test to crash.'),
      ),
      failedRoboscript: v.pipe(
        v.boolean(),
        v.description(
          'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
        ),
      ),
      notInstalled: v.pipe(
        v.boolean(),
        v.description(
          'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
        ),
      ),
      otherNativeCrash: v.pipe(
        v.boolean(),
        v.description('If a native process (including any other than the app) crashed.'),
      ),
      timedOut: v.pipe(
        v.boolean(),
        v.description('If the test overran some time limit, and that is why it failed.'),
      ),
      unableToCrawl: v.pipe(
        v.boolean(),
        v.description(
          'If the robo was unable to crawl the app; perhaps because the app did not start.',
        ),
      ),
    }),
  ),
  v.description('Details for an outcome with a FAILURE outcome summary.'),
)

export type FailureDetail = v.InferOutput<typeof FailureDetailSchema>

export const InconclusiveDetailSchema = v.pipe(
  v.partial(
    v.object({
      abortedByUser: v.pipe(
        v.boolean(),
        v.description(
          'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
        ),
      ),
      hasErrorLogs: v.pipe(
        v.boolean(),
        v.description(
          'If results are being provided to the user in certain cases of infrastructure failures',
        ),
      ),
      infrastructureFailure: v.pipe(
        v.boolean(),
        v.description(
          'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
        ),
      ),
    }),
  ),
  v.description('Details for an outcome with an INCONCLUSIVE outcome summary.'),
)

export type InconclusiveDetail = v.InferOutput<typeof InconclusiveDetailSchema>

export const SkippedDetailSchema = v.pipe(
  v.partial(
    v.object({
      incompatibleAppVersion: v.pipe(
        v.boolean(),
        v.description("If the App doesn't support the specific API level."),
      ),
      incompatibleArchitecture: v.pipe(
        v.boolean(),
        v.description("If the App doesn't run on the specific architecture, for example, x86."),
      ),
      incompatibleDevice: v.pipe(
        v.boolean(),
        v.description("If the requested OS version doesn't run on the specific device model."),
      ),
    }),
  ),
  v.description('Details for an outcome with a SKIPPED outcome summary.'),
)

export type SkippedDetail = v.InferOutput<typeof SkippedDetailSchema>

export const SuccessDetailSchema = v.pipe(
  v.partial(
    v.object({
      otherNativeCrash: v.pipe(
        v.boolean(),
        v.description('If a native process other than the app crashed.'),
      ),
    }),
  ),
  v.description('Details for an outcome with a SUCCESS outcome summary. LINT.IfChange'),
)

export type SuccessDetail = v.InferOutput<typeof SuccessDetailSchema>

export const OutcomeSchema = v.pipe(
  v.partial(
    v.object({
      failureDetail: v.pipe(
        FailureDetailSchema,
        v.description(
          'More information about a FAILURE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not FAILURE. Optional',
        ),
      ),
      inconclusiveDetail: v.pipe(
        InconclusiveDetailSchema,
        v.description(
          'More information about an INCONCLUSIVE outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not INCONCLUSIVE. Optional',
        ),
      ),
      skippedDetail: v.pipe(
        SkippedDetailSchema,
        v.description(
          'More information about a SKIPPED outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SKIPPED. Optional',
        ),
      ),
      successDetail: v.pipe(
        SuccessDetailSchema,
        v.description(
          'More information about a SUCCESS outcome. Returns INVALID_ARGUMENT if this field is set but the summary is not SUCCESS. Optional',
        ),
      ),
      summary: v.pipe(
        v.picklist(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky']),
        v.description('The simplest way to interpret a result. Required'),
      ),
    }),
  ),
  v.description('Interprets a result so that humans and machines can act on it.'),
)

export type Outcome = v.InferOutput<typeof OutcomeSchema>

export const FileReferenceSchema = v.pipe(
  v.partial(
    v.object({
      fileUri: v.pipe(
        v.string(),
        v.description(
          'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
        ),
      ),
    }),
  ),
  v.description('A reference to a file.'),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const TestSuiteOverviewSchema = v.pipe(
  v.partial(
    v.object({
      elapsedTime: v.pipe(DurationSchema, v.description('Elapsed time of test suite.')),
      errorCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
        ),
      ),
      failureCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
        ),
      ),
      flakyCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the test suite. - In create/response: always set - In update request: never',
        ),
      ),
      skippedCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
        ),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
        ),
      ),
      xmlSource: v.pipe(
        FileReferenceSchema,
        v.description(
          'If this test suite was parsed from XML, this is the URI where the original XML file is stored. Note: Multiple test suites can share the same xml_source Returns INVALID_ARGUMENT if the uri format is not supported. - In create/response: optional - In update request: never',
        ),
      ),
    }),
  ),
  v.description(
    'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
  ),
)

export type TestSuiteOverview = v.InferOutput<typeof TestSuiteOverviewSchema>

export const MergedResultSchema = v.pipe(
  v.partial(
    v.object({
      outcome: v.pipe(OutcomeSchema, v.description('Outcome of the resource')),
      state: v.pipe(
        v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
        v.description('State of the resource'),
      ),
      testSuiteOverviews: v.pipe(
        v.array(TestSuiteOverviewSchema),
        v.description(
          'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
        ),
      ),
    }),
  ),
  v.description(
    'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
  ),
)

export type MergedResult = v.InferOutput<typeof MergedResultSchema>

export const ResultsStorageSchema = v.pipe(
  v.partial(
    v.object({
      resultsStoragePath: v.pipe(
        FileReferenceSchema,
        v.description('The root directory for test results.'),
      ),
      xunitXmlFile: v.pipe(FileReferenceSchema, v.description('The path to the Xunit XML file.')),
    }),
  ),
  v.description('The storage for test results.'),
)

export type ResultsStorage = v.InferOutput<typeof ResultsStorageSchema>

export const StepSummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Lightweight summary of a step within this execution.'),
)

export type StepSummary = v.InferOutput<typeof StepSummarySchema>

export const ShardSummarySchema = v.pipe(
  v.partial(
    v.object({
      runs: v.pipe(
        v.array(StepSummarySchema),
        v.description(
          'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
        ),
      ),
      shardResult: v.pipe(MergedResultSchema, v.description('Merged result of the shard.')),
    }),
  ),
  v.description('Result summary for a shard in an environment.'),
)

export type ShardSummary = v.InferOutput<typeof ShardSummarySchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      completionTime: v.pipe(
        TimestampSchema,
        v.description(
          'Output only. The time when the Environment status was set to complete. This value will be set automatically when state transitions to COMPLETE.',
        ),
      ),
      creationTime: v.pipe(
        TimestampSchema,
        v.description('Output only. The time when the Environment was created.'),
      ),
      dimensionValue: v.pipe(
        v.array(EnvironmentDimensionValueEntrySchema),
        v.description(
          'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
        ),
      ),
      environmentId: v.pipe(v.string(), v.description('Output only. An Environment id.')),
      environmentResult: v.pipe(
        MergedResultSchema,
        v.description('Merged result of the environment.'),
      ),
      executionId: v.pipe(v.string(), v.description('Output only. An Execution id.')),
      historyId: v.pipe(v.string(), v.description('Output only. A History id.')),
      projectId: v.pipe(v.string(), v.description('Output only. A Project id.')),
      resultsStorage: v.pipe(
        ResultsStorageSchema,
        v.description('The location where output files are stored in the user bucket.'),
      ),
      shardSummaries: v.pipe(
        v.array(ShardSummarySchema),
        v.description(
          'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
        ),
      ),
    }),
  ),
  v.description(
    'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const MatrixDimensionDefinitionSchema = v.pipe(
  v.partial(v.object({})),
  v.description('One dimension of the matrix of different runs of a step.'),
)

export type MatrixDimensionDefinition = v.InferOutput<typeof MatrixDimensionDefinitionSchema>

export const IosAppInfoSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the app. Required')) })),
  v.description('iOS app information'),
)

export type IosAppInfo = v.InferOutput<typeof IosAppInfoSchema>

export const IosRoboTestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A Robo test for an iOS application.'),
)

export type IosRoboTest = v.InferOutput<typeof IosRoboTestSchema>

export const IosTestLoopSchema = v.pipe(
  v.partial(v.object({ bundleId: v.pipe(v.string(), v.description('Bundle ID of the app.')) })),
  v.description('A game loop test of an iOS application.'),
)

export type IosTestLoop = v.InferOutput<typeof IosTestLoopSchema>

export const IosXcTestSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.pipe(v.string(), v.description('Bundle ID of the app.')),
      xcodeVersion: v.pipe(v.string(), v.description('Xcode version that the test was run with.')),
    }),
  ),
  v.description('A test of an iOS application that uses the XCTest framework.'),
)

export type IosXcTest = v.InferOutput<typeof IosXcTestSchema>

export const IosTestSchema = v.pipe(
  v.partial(
    v.object({
      iosAppInfo: v.pipe(
        IosAppInfoSchema,
        v.description('Information about the application under test.'),
      ),
      iosRoboTest: v.pipe(IosRoboTestSchema, v.description('An iOS Robo test.')),
      iosTestLoop: v.pipe(IosTestLoopSchema, v.description('An iOS test loop.')),
      iosXcTest: v.pipe(IosXcTestSchema, v.description('An iOS XCTest.')),
      testTimeout: v.pipe(
        DurationSchema,
        v.description('Max time a test is allowed to run before it is automatically cancelled.'),
      ),
    }),
  ),
  v.description('A iOS mobile test specification'),
)

export type IosTest = v.InferOutput<typeof IosTestSchema>

export const SpecificationSchema = v.pipe(
  v.partial(
    v.object({
      androidTest: v.pipe(
        AndroidTestSchema,
        v.description('An Android mobile test execution specification.'),
      ),
      iosTest: v.pipe(IosTestSchema, v.description('An iOS mobile test execution specification.')),
    }),
  ),
  v.description('The details about how to run the execution.'),
)

export type Specification = v.InferOutput<typeof SpecificationSchema>

export const ExecutionSchema = v.pipe(
  v.partial(
    v.object({
      completionTime: v.pipe(
        TimestampSchema,
        v.description(
          'The time when the Execution status transitioned to COMPLETE. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
        ),
      ),
      creationTime: v.pipe(
        TimestampSchema,
        v.description(
          'The time when the Execution was created. This value will be set automatically when CreateExecution is called. - In response: always set - In create/update request: never set',
        ),
      ),
      dimensionDefinitions: v.pipe(
        v.array(MatrixDimensionDefinitionSchema),
        v.description(
          'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
        ),
      ),
      executionId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
        ),
      ),
      outcome: v.pipe(
        OutcomeSchema,
        v.description(
          'Classify the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
      specification: v.pipe(
        SpecificationSchema,
        v.description(
          'Lightweight information about execution request. - In response: present if set by create - In create: optional - In update: optional',
        ),
      ),
      state: v.pipe(
        v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
        v.description(
          'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
        ),
      ),
      testExecutionMatrixId: v.pipe(
        v.string(),
        v.description(
          'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
        ),
      ),
    }),
  ),
  v.description(
    'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
  ),
)

export type Execution = v.InferOutput<typeof ExecutionSchema>

export const FailedToInstallSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Failed to install the APK.'),
)

export type FailedToInstall = v.InferOutput<typeof FailedToInstallSchema>

export const FatalExceptionSchema = v.pipe(
  v.partial(
    v.object({
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('The stack trace of the fatal exception. Optional.'),
      ),
    }),
  ),
  v.description('Additional details for a fatal exception.'),
)

export type FatalException = v.InferOutput<typeof FatalExceptionSchema>

export const GraphicsStatsBucketSchema = v.partial(
  v.object({
    frameCount: v.pipe(v.string(), v.description('Number of frames in the bucket.')),
    renderMillis: v.pipe(v.string(), v.description('Lower bound of render time in milliseconds.')),
  }),
)

export type GraphicsStatsBucket = v.InferOutput<typeof GraphicsStatsBucketSchema>

export const GraphicsStatsSchema = v.pipe(
  v.partial(
    v.object({
      buckets: v.pipe(
        v.array(GraphicsStatsBucketSchema),
        v.description(
          'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
        ),
      ),
      highInputLatencyCount: v.pipe(
        v.string(),
        v.description('Total "high input latency" events.'),
      ),
      jankyFrames: v.pipe(
        v.string(),
        v.description('Total frames with slow render time. Should be <= total_frames.'),
      ),
      missedVsyncCount: v.pipe(v.string(), v.description('Total "missed vsync" events.')),
      p50Millis: v.pipe(
        v.string(),
        v.description('50th percentile frame render time in milliseconds.'),
      ),
      p90Millis: v.pipe(
        v.string(),
        v.description('90th percentile frame render time in milliseconds.'),
      ),
      p95Millis: v.pipe(
        v.string(),
        v.description('95th percentile frame render time in milliseconds.'),
      ),
      p99Millis: v.pipe(
        v.string(),
        v.description('99th percentile frame render time in milliseconds.'),
      ),
      slowBitmapUploadCount: v.pipe(
        v.string(),
        v.description('Total "slow bitmap upload" events.'),
      ),
      slowDrawCount: v.pipe(v.string(), v.description('Total "slow draw" events.')),
      slowUiThreadCount: v.pipe(v.string(), v.description('Total "slow UI thread" events.')),
      totalFrames: v.pipe(v.string(), v.description('Total frames rendered by package.')),
    }),
  ),
  v.description(
    "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
  ),
)

export type GraphicsStats = v.InferOutput<typeof GraphicsStatsSchema>

export const HistorySchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
        ),
      ),
      historyId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
        ),
      ),
      testPlatform: v.pipe(
        v.picklist(['unknownPlatform', 'android', 'ios']),
        v.description(
          'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
        ),
      ),
    }),
  ),
  v.description(
    'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
  ),
)

export type History = v.InferOutput<typeof HistorySchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const TestCaseReferenceSchema = v.pipe(
  v.partial(
    v.object({
      className: v.pipe(v.string(), v.description('The name of the class.')),
      name: v.pipe(v.string(), v.description('The name of the test case. Required.')),
      testSuiteName: v.pipe(
        v.string(),
        v.description('The name of the test suite to which this test case belongs.'),
      ),
    }),
  ),
  v.description(
    'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
  ),
)

export type TestCaseReference = v.InferOutput<typeof TestCaseReferenceSchema>

export const ToolOutputReferenceSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(
        TimestampSchema,
        v.description(
          'The creation time of the file. - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
      output: v.pipe(
        FileReferenceSchema,
        v.description(
          'A FileReference to an output file. - In response: always set - In create/update request: always set',
        ),
      ),
      testCase: v.pipe(
        TestCaseReferenceSchema,
        v.description(
          'The test case to which this output file belongs. - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
    }),
  ),
  v.description('A reference to a ToolExecution output file.'),
)

export type ToolOutputReference = v.InferOutput<typeof ToolOutputReferenceSchema>

export const ThumbnailSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description('The thumbnail\'s content type, i.e. "image/png". Always set.'),
      ),
      data: v.pipe(
        v.string(),
        v.description(
          'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
        ),
      ),
      heightPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the thumbnail, in pixels. Always set.'),
      ),
      widthPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the thumbnail, in pixels. Always set.'),
      ),
    }),
  ),
  v.description('A single thumbnail, with its size and format.'),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        StatusSchema,
        v.description('An error explaining why the thumbnail could not be rendered.'),
      ),
      sourceImage: v.pipe(
        ToolOutputReferenceSchema,
        v.description(
          'A reference to the full-size, original image. This is the same as the tool_outputs entry for the image under its Step. Always set.',
        ),
      ),
      stepId: v.pipe(
        v.string(),
        v.description('The step to which the image is attached. Always set.'),
      ),
      thumbnail: v.pipe(ThumbnailSchema, v.description('The thumbnail.')),
    }),
  ),
  v.description('An image, with a link to the main image and a thumbnail.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const InAppPurchasesFoundSchema = v.pipe(
  v.partial(
    v.object({
      inAppPurchasesFlowsExplored: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
        ),
      ),
      inAppPurchasesFlowsStarted: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of in-app purchases flows started.'),
      ),
    }),
  ),
  v.description('Additional details of in-app purchases encountered during the crawl.'),
)

export type InAppPurchasesFound = v.InferOutput<typeof InAppPurchasesFoundSchema>

export const IndividualOutcomeSchema = v.pipe(
  v.partial(
    v.object({
      multistepNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
        ),
      ),
      outcomeSummary: v.picklist([
        'unset',
        'success',
        'failure',
        'inconclusive',
        'skipped',
        'flaky',
      ]),
      runDuration: v.pipe(DurationSchema, v.description('How long it took for this step to run.')),
      stepId: v.string(),
    }),
  ),
  v.description(
    'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
  ),
)

export type IndividualOutcome = v.InferOutput<typeof IndividualOutcomeSchema>

export const InsufficientCoverageSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A warning that Robo did not crawl potentially important parts of the app.'),
)

export type InsufficientCoverage = v.InferOutput<typeof InsufficientCoverageSchema>

export const IosAppCrashedSchema = v.pipe(
  v.partial(
    v.object({
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('The stack trace, if one is available. Optional.'),
      ),
    }),
  ),
  v.description('Additional details for an iOS app crash.'),
)

export type IosAppCrashed = v.InferOutput<typeof IosAppCrashedSchema>

export const LauncherActivityNotFoundSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Failed to find the launcher activity of an app.'),
)

export type LauncherActivityNotFound = v.InferOutput<typeof LauncherActivityNotFoundSchema>

export const ListEnvironmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(v.array(EnvironmentSchema), v.description('Environments. Always set.')),
      executionId: v.pipe(v.string(), v.description('A Execution id Always set.')),
      historyId: v.pipe(v.string(), v.description('A History id. Always set.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
        ),
      ),
      projectId: v.pipe(v.string(), v.description('A Project id. Always set.')),
    }),
  ),
  v.description('Response message for EnvironmentService.ListEnvironments.'),
)

export type ListEnvironmentsResponse = v.InferOutput<typeof ListEnvironmentsResponseSchema>

export const ListExecutionsResponseSchema = v.partial(
  v.object({
    executions: v.pipe(v.array(ExecutionSchema), v.description('Executions. Always set.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
      ),
    ),
  }),
)

export type ListExecutionsResponse = v.InferOutput<typeof ListExecutionsResponseSchema>

export const ListHistoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      histories: v.pipe(v.array(HistorySchema), v.description('Histories.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
        ),
      ),
    }),
  ),
  v.description('Response message for HistoryService.List'),
)

export type ListHistoriesResponse = v.InferOutput<typeof ListHistoriesResponseSchema>

export const PerfSampleSeriesSchema = v.pipe(
  v.partial(
    v.object({
      basicPerfSampleSeries: v.pipe(
        BasicPerfSampleSeriesSchema,
        v.description('Basic series represented by a line chart'),
      ),
      executionId: v.pipe(v.string(), v.description('A tool results execution ID. @OutputOnly')),
      historyId: v.pipe(v.string(), v.description('A tool results history ID. @OutputOnly')),
      projectId: v.pipe(v.string(), v.description('The cloud project @OutputOnly')),
      sampleSeriesId: v.pipe(v.string(), v.description('A sample series id @OutputOnly')),
      stepId: v.pipe(v.string(), v.description('A tool results step ID. @OutputOnly')),
    }),
  ),
  v.description('Resource representing a collection of performance samples (or data points)'),
)

export type PerfSampleSeries = v.InferOutput<typeof PerfSampleSeriesSchema>

export const ListPerfSampleSeriesResponseSchema = v.partial(
  v.object({
    perfSampleSeries: v.pipe(
      v.array(PerfSampleSeriesSchema),
      v.description('The resulting PerfSampleSeries sorted by id'),
    ),
  }),
)

export type ListPerfSampleSeriesResponse = v.InferOutput<typeof ListPerfSampleSeriesResponseSchema>

export const ListPerfSamplesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
      ),
    ),
    perfSamples: v.array(PerfSampleSchema),
  }),
)

export type ListPerfSamplesResponse = v.InferOutput<typeof ListPerfSamplesResponseSchema>

export const ScreenSchema = v.partial(
  v.object({
    fileReference: v.pipe(v.string(), v.description('File reference of the png file. Required.')),
    locale: v.pipe(
      v.string(),
      v.description('Locale of the device that the screenshot was taken on. Required.'),
    ),
    model: v.pipe(
      v.string(),
      v.description('Model of the device that the screenshot was taken on. Required.'),
    ),
    version: v.pipe(
      v.string(),
      v.description('OS version of the device that the screenshot was taken on. Required.'),
    ),
  }),
)

export type Screen = v.InferOutput<typeof ScreenSchema>

export const ScreenshotClusterSchema = v.partial(
  v.object({
    activity: v.pipe(
      v.string(),
      v.description('A string that describes the activity of every screen in the cluster.'),
    ),
    clusterId: v.pipe(
      v.string(),
      v.description('A unique identifier for the cluster. @OutputOnly'),
    ),
    keyScreen: v.pipe(
      ScreenSchema,
      v.description(
        'A singular screen that represents the cluster as a whole. This screen will act as the "cover" of the entire cluster. When users look at the clusters, only the key screen from each cluster will be shown. Which screen is the key screen is determined by the ClusteringAlgorithm',
      ),
    ),
    screens: v.pipe(v.array(ScreenSchema), v.description('Full list of screens.')),
  }),
)

export type ScreenshotCluster = v.InferOutput<typeof ScreenshotClusterSchema>

export const ListScreenshotClustersResponseSchema = v.partial(
  v.object({
    clusters: v.pipe(
      v.array(ScreenshotClusterSchema),
      v.description('The set of clusters associated with an execution Always set'),
    ),
  }),
)

export type ListScreenshotClustersResponse = v.InferOutput<
  typeof ListScreenshotClustersResponseSchema
>

export const SafeHtmlProtoSchema = v.pipe(
  v.partial(
    v.object({
      privateDoNotAccessOrElseSafeHtmlWrappedValue: v.pipe(
        v.string(),
        v.description(
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
        ),
      ),
    }),
  ),
  v.description(
    "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
  ),
)

export type SafeHtmlProto = v.InferOutput<typeof SafeHtmlProtoSchema>

export const RegionProtoSchema = v.pipe(
  v.partial(
    v.object({
      heightPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height, in pixels. Always set.'),
      ),
      leftPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The left side of the rectangle, in pixels. Always set.'),
      ),
      topPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The top of the rectangle, in pixels. Always set.'),
      ),
      widthPx: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width, in pixels. Always set.'),
      ),
    }),
  ),
  v.description('A rectangular region.'),
)

export type RegionProto = v.InferOutput<typeof RegionProtoSchema>

export const SuggestionProtoSchema = v.partial(
  v.object({
    helpUrl: v.pipe(
      v.string(),
      v.description(
        'Reference to a help center article concerning this type of suggestion. Always set.',
      ),
    ),
    longMessage: v.pipe(
      SafeHtmlProtoSchema,
      v.description(
        "Message, in the user's language, explaining the suggestion, which may contain markup. Always set.",
      ),
    ),
    priority: v.pipe(
      v.picklist(['unknownPriority', 'error', 'warning', 'info']),
      v.description('Relative importance of a suggestion. Always set.'),
    ),
    pseudoResourceId: v.pipe(
      v.string(),
      v.description(
        'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
      ),
    ),
    region: v.pipe(
      RegionProtoSchema,
      v.description('Region within the screenshot that is relevant to this suggestion. Optional.'),
    ),
    resourceName: v.pipe(
      v.string(),
      v.description('Reference to a view element, identified by its resource name, if it has one.'),
    ),
    screenId: v.pipe(
      v.string(),
      v.description(
        'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
      ),
    ),
    secondaryPriority: v.pipe(
      v.number(),
      v.description(
        'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
      ),
    ),
    shortMessage: v.pipe(
      SafeHtmlProtoSchema,
      v.description(
        "Concise message, in the user's language, representing the suggestion, which may contain markup. Always set.",
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        "General title for the suggestion, in the user's language, without markup. Always set.",
      ),
    ),
  }),
)

export type SuggestionProto = v.InferOutput<typeof SuggestionProtoSchema>

export const SuggestionClusterProtoSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.picklist([
          'unknownCategory',
          'contentLabeling',
          'touchTargetSize',
          'lowContrast',
          'implementation',
        ]),
        v.description('Category in which these types of suggestions should appear. Always set.'),
      ),
      suggestions: v.pipe(
        v.array(SuggestionProtoSchema),
        v.description(
          'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
        ),
      ),
    }),
  ),
  v.description(
    "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
  ),
)

export type SuggestionClusterProto = v.InferOutput<typeof SuggestionClusterProtoSchema>

export const ListStepAccessibilityClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.pipe(
        v.array(SuggestionClusterProtoSchema),
        v.description(
          'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
        ),
      ),
    }),
  ),
  v.description('Response message for AccessibilityService.ListStepAccessibilityClusters.'),
)

export type ListStepAccessibilityClustersResponse = v.InferOutput<
  typeof ListStepAccessibilityClustersResponseSchema
>

export const ListStepThumbnailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
        ),
      ),
      thumbnails: v.pipe(
        v.array(ImageSchema),
        v.description(
          'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
        ),
      ),
    }),
  ),
  v.description('A response containing the thumbnails in a step.'),
)

export type ListStepThumbnailsResponse = v.InferOutput<typeof ListStepThumbnailsResponseSchema>

export const StepDimensionValueEntrySchema = v.partial(
  v.object({ key: v.string(), value: v.string() }),
)

export type StepDimensionValueEntry = v.InferOutput<typeof StepDimensionValueEntrySchema>

export const StepLabelsEntrySchema = v.partial(v.object({ key: v.string(), value: v.string() }))

export type StepLabelsEntry = v.InferOutput<typeof StepLabelsEntrySchema>

export const PrimaryStepSchema = v.pipe(
  v.partial(
    v.object({
      individualOutcome: v.pipe(
        v.array(IndividualOutcomeSchema),
        v.description('Step Id and outcome of each individual step.'),
      ),
      rollUp: v.pipe(
        v.picklist(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky']),
        v.description(
          'Rollup test status of multiple steps that were run with the same configuration as a group.',
        ),
      ),
    }),
  ),
  v.description(
    'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
  ),
)

export type PrimaryStep = v.InferOutput<typeof PrimaryStepSchema>

export const MultiStepSchema = v.pipe(
  v.partial(
    v.object({
      multistepNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
        ),
      ),
      primaryStep: v.pipe(
        PrimaryStepSchema,
        v.description('Present if it is a primary (original) step.'),
      ),
      primaryStepId: v.pipe(
        v.string(),
        v.description('Step Id of the primary (original) step, which might be this step.'),
      ),
    }),
  ),
  v.description('Details when multiple steps are run with the same configuration as a group.'),
)

export type MultiStep = v.InferOutput<typeof MultiStepSchema>

export const TestIssueSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.picklist(['unspecifiedCategory', 'common', 'robo']),
        v.description('Category of issue. Required.'),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description('A brief human-readable message describing the issue. Required.'),
      ),
      severity: v.pipe(
        v.picklist(['unspecifiedSeverity', 'info', 'suggestion', 'warning', 'severe']),
        v.description('Severity of issue. Required.'),
      ),
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('Deprecated in favor of stack trace fields inside specific warnings.'),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of issue. Required.'),
      ),
      warning: v.pipe(
        AnySchema,
        v.description(
          'Warning message with additional details of the issue. Should always be a message from com.google.devtools.toolresults.v1.warnings',
        ),
      ),
    }),
  ),
  v.description('An issue detected occurring during a test execution.'),
)

export type TestIssue = v.InferOutput<typeof TestIssueSchema>

export const TestTimingSchema = v.pipe(
  v.partial(
    v.object({
      testProcessDuration: v.pipe(
        DurationSchema,
        v.description(
          'How long it took to run the test process. - In response: present if previously set. - In create/update request: optional',
        ),
      ),
    }),
  ),
  v.description('Testing timing break down to know phases.'),
)

export type TestTiming = v.InferOutput<typeof TestTimingSchema>

export const ToolExitCodeSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
        ),
      ),
    }),
  ),
  v.description('Exit code from a tool execution.'),
)

export type ToolExitCode = v.InferOutput<typeof ToolExitCodeSchema>

export const ToolExecutionSchema = v.pipe(
  v.partial(
    v.object({
      commandLineArguments: v.pipe(
        v.array(v.string()),
        v.description(
          'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
        ),
      ),
      exitCode: v.pipe(
        ToolExitCodeSchema,
        v.description(
          'Tool execution exit code. This field will be set once the tool has exited. - In response: present if set by create/update request - In create request: optional - In update request: optional, a FAILED_PRECONDITION error will be returned if an exit_code is already set.',
        ),
      ),
      toolLogs: v.pipe(
        v.array(FileReferenceSchema),
        v.description(
          'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
        ),
      ),
      toolOutputs: v.pipe(
        v.array(ToolOutputReferenceSchema),
        v.description(
          'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
        ),
      ),
    }),
  ),
  v.description(
    'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
  ),
)

export type ToolExecution = v.InferOutput<typeof ToolExecutionSchema>

export const TestExecutionStepSchema = v.pipe(
  v.partial(
    v.object({
      testIssues: v.pipe(
        v.array(TestIssueSchema),
        v.description(
          'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
        ),
      ),
      testSuiteOverviews: v.pipe(
        v.array(TestSuiteOverviewSchema),
        v.description(
          'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
        ),
      ),
      testTiming: v.pipe(
        TestTimingSchema,
        v.description(
          'The timing break down of the test execution. - In response: present if set by create or update - In create/update request: optional',
        ),
      ),
      toolExecution: v.pipe(
        ToolExecutionSchema,
        v.description(
          'Represents the execution of the test runner. The exit code of this tool will be used to determine if the test passed. - In response: always set - In create/update request: optional',
        ),
      ),
    }),
  ),
  v.description(
    "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
  ),
)

export type TestExecutionStep = v.InferOutput<typeof TestExecutionStepSchema>

export const ToolExecutionStepSchema = v.pipe(
  v.partial(
    v.object({
      toolExecution: v.pipe(
        ToolExecutionSchema,
        v.description(
          'A Tool execution. - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
    }),
  ),
  v.description(
    'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
  ),
)

export type ToolExecutionStep = v.InferOutput<typeof ToolExecutionStepSchema>

export const StepSchema = v.pipe(
  v.partial(
    v.object({
      completionTime: v.pipe(
        TimestampSchema,
        v.description(
          'The time when the step status was set to complete. This value will be set automatically when state transitions to COMPLETE. - In response: set if the execution state is COMPLETE. - In create/update request: never set',
        ),
      ),
      creationTime: v.pipe(
        TimestampSchema,
        v.description(
          'The time when the step was created. - In response: always set - In create/update request: never set',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
      deviceUsageDuration: v.pipe(
        DurationSchema,
        v.description(
          "How much the device resource is used to perform the test. This is the device usage used for billing purpose, which is different from the run_duration, for example, infrastructure failure won't be charged for device usage. PRECONDITION_FAILED will be returned if one attempts to set a device_usage on a step which already has this field set. - In response: present if previously set. - In create request: optional - In update request: optional",
        ),
      ),
      dimensionValue: v.pipe(
        v.array(StepDimensionValueEntrySchema),
        v.description(
          "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
        ),
      ),
      hasImages: v.pipe(
        v.boolean(),
        v.description(
          'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
        ),
      ),
      labels: v.pipe(
        v.array(StepLabelsEntrySchema),
        v.description(
          "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
        ),
      ),
      multiStep: v.pipe(
        MultiStepSchema,
        v.description(
          "Details when multiple steps are run with the same configuration as a group. These details can be used identify which group this step is part of. It also identifies the groups 'primary step' which indexes all the group members. - In response: present if previously set. - In create request: optional, set iff this step was performed more than once. - In update request: optional",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
        ),
      ),
      outcome: v.pipe(
        OutcomeSchema,
        v.description(
          'Classification of the result, for example into SUCCESS or FAILURE - In response: present if set by create/update request - In create/update request: optional',
        ),
      ),
      runDuration: v.pipe(
        DurationSchema,
        v.description(
          'How long it took for this step to run. If unset, this is set to the difference between creation_time and completion_time when the step is set to the COMPLETE state. In some cases, it is appropriate to set this value separately: For instance, if a step is created, but the operation it represents is queued for a few minutes before it executes, it would be appropriate not to include the time spent queued in its run_duration. PRECONDITION_FAILED will be returned if one attempts to set a run_duration on a step which already has this field set. - In response: present if previously set; always present on COMPLETE step - In create request: optional - In update request: optional',
        ),
      ),
      state: v.pipe(
        v.picklist(['unknownState', 'pending', 'inProgress', 'complete']),
        v.description(
          'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
        ),
      ),
      stepId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
        ),
      ),
      testExecutionStep: v.pipe(
        TestExecutionStepSchema,
        v.description('An execution of a test runner.'),
      ),
      toolExecutionStep: v.pipe(
        ToolExecutionStepSchema,
        v.description("An execution of a tool (used for steps we don't explicitly support)."),
      ),
    }),
  ),
  v.description(
    "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
  ),
)

export type Step = v.InferOutput<typeof StepSchema>

export const ListStepsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
        ),
      ),
      steps: v.pipe(v.array(StepSchema), v.description('Steps.')),
    }),
  ),
  v.description('Response message for StepService.List.'),
)

export type ListStepsResponse = v.InferOutput<typeof ListStepsResponseSchema>

export const TestCaseSchema = v.partial(
  v.object({
    elapsedTime: v.pipe(
      DurationSchema,
      v.description('The elapsed run time of the test case. Required.'),
    ),
    endTime: v.pipe(TimestampSchema, v.description('The end time of the test case.')),
    skippedMessage: v.pipe(
      v.string(),
      v.description('Why the test case was skipped. Present only for skipped test case'),
    ),
    stackTraces: v.pipe(
      v.array(StackTraceSchema),
      v.description(
        'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
      ),
    ),
    startTime: v.pipe(TimestampSchema, v.description('The start time of the test case.')),
    status: v.pipe(
      v.picklist(['passed', 'failed', 'error', 'skipped', 'flaky']),
      v.description('The status of the test case. Required.'),
    ),
    testCaseId: v.pipe(
      v.string(),
      v.description('A unique identifier within a Step for this Test Case.'),
    ),
    testCaseReference: v.pipe(
      TestCaseReferenceSchema,
      v.description('Test case reference, e.g. name, class name and test suite name. Required.'),
    ),
    toolOutputs: v.pipe(
      v.array(ToolOutputReferenceSchema),
      v.description(
        'References to opaque files of any format output by the tool execution. @OutputOnly',
      ),
    ),
  }),
)

export type TestCase = v.InferOutput<typeof TestCaseSchema>

export const ListTestCasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.string(),
      testCases: v.pipe(v.array(TestCaseSchema), v.description('List of test cases.')),
    }),
  ),
  v.description('Response message for StepService.ListTestCases.'),
)

export type ListTestCasesResponse = v.InferOutput<typeof ListTestCasesResponseSchema>

export const LogcatCollectionErrorSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A warning that there were issues in logcat collection.'),
)

export type LogcatCollectionError = v.InferOutput<typeof LogcatCollectionErrorSchema>

export const MemoryInfoSchema = v.partial(
  v.object({
    memoryCapInKibibyte: v.pipe(
      v.string(),
      v.description('Maximum memory that can be allocated to the process in KiB'),
    ),
    memoryTotalInKibibyte: v.pipe(
      v.string(),
      v.description('Total memory available on the device in KiB'),
    ),
  }),
)

export type MemoryInfo = v.InferOutput<typeof MemoryInfoSchema>

export const NativeCrashSchema = v.pipe(
  v.partial(
    v.object({
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('The stack trace of the native crash. Optional.'),
      ),
    }),
  ),
  v.description('Additional details for a native crash.'),
)

export type NativeCrash = v.InferOutput<typeof NativeCrashSchema>

export const PendingGoogleUpdateInsightSchema = v.pipe(
  v.partial(
    v.object({
      nameOfGoogleLibrary: v.pipe(
        v.string(),
        v.description('The name of the Google-provided library with the non-SDK API dependency.'),
      ),
    }),
  ),
  v.description(
    'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
  ),
)

export type PendingGoogleUpdateInsight = v.InferOutput<typeof PendingGoogleUpdateInsightSchema>

export const UpgradeInsightSchema = v.pipe(
  v.partial(
    v.object({
      packageName: v.pipe(v.string(), v.description('The name of the package to be upgraded.')),
      upgradeToVersion: v.pipe(
        v.string(),
        v.description(
          'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
        ),
      ),
    }),
  ),
  v.description(
    'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
  ),
)

export type UpgradeInsight = v.InferOutput<typeof UpgradeInsightSchema>

export const NonSdkApiInsightSchema = v.pipe(
  v.partial(
    v.object({
      exampleTraceMessages: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional sample stack traces, for which this insight applies (there should be at least one).',
        ),
      ),
      matcherId: v.pipe(
        v.string(),
        v.description(
          'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
        ),
      ),
      pendingGoogleUpdateInsight: v.pipe(
        PendingGoogleUpdateInsightSchema,
        v.description(
          'An insight indicating that the hidden API usage originates from a Google-provided library.',
        ),
      ),
      upgradeInsight: v.pipe(
        UpgradeInsightSchema,
        v.description(
          'An insight indicating that the hidden API usage originates from the use of a library that needs to be upgraded.',
        ),
      ),
    }),
  ),
  v.description('Non-SDK API insights (to address debugging solutions).'),
)

export type NonSdkApiInsight = v.InferOutput<typeof NonSdkApiInsightSchema>

export const NonSdkApiSchema = v.pipe(
  v.partial(
    v.object({
      apiSignature: v.pipe(v.string(), v.description('The signature of the Non-SDK API')),
      exampleStackTraces: v.pipe(
        v.array(v.string()),
        v.description('Example stack traces of this API being called.'),
      ),
      insights: v.pipe(
        v.array(NonSdkApiInsightSchema),
        v.description('Optional debugging insights for non-SDK API violations.'),
      ),
      invocationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of times this API was observed to have been called.'),
      ),
      list: v.pipe(
        v.picklist([
          'NONE',
          'WHITE',
          'BLACK',
          'GREY',
          'GREY_MAX_O',
          'GREY_MAX_P',
          'GREY_MAX_Q',
          'GREY_MAX_R',
        ]),
        v.description('Which list this API appears on'),
      ),
    }),
  ),
  v.description(
    'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
  ),
)

export type NonSdkApi = v.InferOutput<typeof NonSdkApiSchema>

export const NonSdkApiUsageViolationSchema = v.pipe(
  v.partial(
    v.object({
      apiSignatures: v.pipe(
        v.array(v.string()),
        v.description("Signatures of a subset of those hidden API's."),
      ),
      uniqueApis: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Total number of unique hidden API's accessed."),
      ),
    }),
  ),
  v.description('Additional details for a non-sdk API usage violation.'),
)

export type NonSdkApiUsageViolation = v.InferOutput<typeof NonSdkApiUsageViolationSchema>

export const NonSdkApiUsageViolationReportSchema = v.pipe(
  v.partial(
    v.object({
      exampleApis: v.pipe(
        v.array(NonSdkApiSchema),
        v.description('Examples of the detected API usages.'),
      ),
      minSdkVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum API level required for the application to run.'),
      ),
      targetSdkVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specifies the API Level on which the application is designed to run.'),
      ),
      uniqueApis: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Total number of unique Non-SDK API's accessed."),
      ),
    }),
  ),
  v.description('Contains a summary and examples of non-sdk API usage violations.'),
)

export type NonSdkApiUsageViolationReport = v.InferOutput<
  typeof NonSdkApiUsageViolationReportSchema
>

export const OverlappingUIElementsSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(
        v.array(v.string()),
        v.description('Resource names of the overlapping screen elements'),
      ),
      screenId: v.pipe(v.string(), v.description('The screen id of the elements')),
    }),
  ),
  v.description(
    'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
  ),
)

export type OverlappingUIElements = v.InferOutput<typeof OverlappingUIElementsSchema>

export const PerfEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      cpuInfo: v.pipe(CPUInfoSchema, v.description('CPU related environment info')),
      memoryInfo: v.pipe(MemoryInfoSchema, v.description('Memory related environment info')),
    }),
  ),
  v.description('Encapsulates performance environment info'),
)

export type PerfEnvironment = v.InferOutput<typeof PerfEnvironmentSchema>

export const PerfMetricsSummarySchema = v.pipe(
  v.partial(
    v.object({
      appStartTime: AppStartTimeSchema,
      executionId: v.pipe(v.string(), v.description('A tool results execution ID. @OutputOnly')),
      graphicsStats: v.pipe(
        GraphicsStatsSchema,
        v.description(
          'Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.',
        ),
      ),
      historyId: v.pipe(v.string(), v.description('A tool results history ID. @OutputOnly')),
      perfEnvironment: v.pipe(
        PerfEnvironmentSchema,
        v.description('Describes the environment in which the performance metrics were collected'),
      ),
      perfMetrics: v.pipe(
        v.array(v.picklist(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics'])),
        v.description('Set of resource collected'),
      ),
      projectId: v.pipe(v.string(), v.description('The cloud project @OutputOnly')),
      stepId: v.pipe(v.string(), v.description('A tool results step ID. @OutputOnly')),
    }),
  ),
  v.description('A summary of perf metrics collected and performance environment info'),
)

export type PerfMetricsSummary = v.InferOutput<typeof PerfMetricsSummarySchema>

export const PerformedGoogleLoginSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A notification that Robo signed in with Google.'),
)

export type PerformedGoogleLogin = v.InferOutput<typeof PerformedGoogleLoginSchema>

export const PerformedMonkeyActionsSchema = v.pipe(
  v.partial(
    v.object({
      totalActions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of monkey actions performed during the crawl.'),
      ),
    }),
  ),
  v.description('A notification that Robo performed some monkey actions.'),
)

export type PerformedMonkeyActions = v.InferOutput<typeof PerformedMonkeyActionsSchema>

export const ProjectSettingsSchema = v.pipe(
  v.partial(
    v.object({
      defaultBucket: v.pipe(
        v.string(),
        v.description(
          'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
        ),
      ),
    }),
  ),
  v.description('Per-project settings for the Tool Results service.'),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const PublishXunitXmlFilesRequestSchema = v.pipe(
  v.partial(
    v.object({
      xunitXmlFiles: v.pipe(
        v.array(FileReferenceSchema),
        v.description(
          'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
        ),
      ),
    }),
  ),
  v.description('Request message for StepService.PublishXunitXmlFiles.'),
)

export type PublishXunitXmlFilesRequest = v.InferOutput<typeof PublishXunitXmlFilesRequestSchema>

export const RoboScriptExecutionSchema = v.pipe(
  v.partial(
    v.object({
      successfulActions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of Robo script actions executed successfully.'),
      ),
      totalActions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of actions in the Robo script.'),
      ),
    }),
  ),
  v.description('Execution stats for a user-provided Robo script.'),
)

export type RoboScriptExecution = v.InferOutput<typeof RoboScriptExecutionSchema>

export const StartActivityNotFoundSchema = v.pipe(
  v.partial(v.object({ action: v.string(), uri: v.string() })),
  v.description('User provided intent failed to resolve to an activity.'),
)

export type StartActivityNotFound = v.InferOutput<typeof StartActivityNotFoundSchema>

export const UIElementTooDeepSchema = v.pipe(
  v.partial(
    v.object({
      depth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The depth of the screen element'),
      ),
      screenId: v.pipe(v.string(), v.description('The screen id of the element')),
      screenStateId: v.pipe(v.string(), v.description('The screen state id of the element')),
    }),
  ),
  v.description('A warning that the screen hierarchy is deeper than the recommended threshold.'),
)

export type UIElementTooDeep = v.InferOutput<typeof UIElementTooDeepSchema>

export const UnspecifiedWarningSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Default unspecified warning.'),
)

export type UnspecifiedWarning = v.InferOutput<typeof UnspecifiedWarningSchema>

export const UnusedRoboDirectiveSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(v.string(), v.description('The name of the resource that was unused.')),
    }),
  ),
  v.description('Additional details of an unused robodirective.'),
)

export type UnusedRoboDirective = v.InferOutput<typeof UnusedRoboDirectiveSchema>

export const UsedRoboDirectiveSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(v.string(), v.description('The name of the resource that was used.')),
    }),
  ),
  v.description('Additional details of a used Robo directive.'),
)

export type UsedRoboDirective = v.InferOutput<typeof UsedRoboDirectiveSchema>

export const UsedRoboIgnoreDirectiveSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(v.string(), v.description('The name of the resource that was ignored.')),
    }),
  ),
  v.description(
    'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
  ),
)

export type UsedRoboIgnoreDirective = v.InferOutput<typeof UsedRoboIgnoreDirectiveSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filterByName: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListHistoriesResponseSchema,
})

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
    }),
  ),
  json: HistorySchema,
  response: HistorySchema,
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), historyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: HistorySchema,
})

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListExecutionsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        requestId: v.string(),
      }),
    ),
    json: ExecutionSchema,
    response: ExecutionSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ExecutionSchema,
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        requestId: v.string(),
      }),
    ),
    json: ExecutionSchema,
    response: ExecutionSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ListScreenshotClustersResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      clusterId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ScreenshotClusterSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListEnvironmentsResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      environmentId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: EnvironmentSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListStepsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), historyId: v.string(), executionId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        requestId: v.string(),
      }),
    ),
    json: StepSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: StepSchema,
  })

export const patchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        requestId: v.string(),
      }),
    ),
    json: StepSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: PerfMetricsSummarySchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: PerfMetricsSummarySchema,
    response: PerfMetricsSummarySchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        filter: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics']),
          ),
        ),
      }),
    ),
    response: ListPerfSampleSeriesResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: PerfSampleSeriesSchema,
    response: PerfSampleSeriesSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
      sampleSeriesId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: PerfSampleSeriesSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
      sampleSeriesId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListPerfSamplesResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
      sampleSeriesId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: BatchCreatePerfSamplesRequestSchema,
    response: BatchCreatePerfSamplesResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListTestCasesResponseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
      testCaseId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: TestCaseSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: ListStepThumbnailsResponseSchema,
  })

export const postToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPublishXunitXmlFilesHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      historyId: v.string(),
      executionId: v.string(),
      stepId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: PublishXunitXmlFilesRequestSchema,
    response: StepSchema,
  })

export const getToolresultsV1beta3ProjectsProjectIdSettingsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProjectSettingsSchema,
})

export const postToolresultsV1beta3ProjectsProjectIdInitializeSettingsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProjectSettingsSchema,
})

export const getToolresultsV1beta3NameAccessibilityClustersHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      locale: v.string(),
    }),
  ),
  response: ListStepAccessibilityClustersResponseSchema,
})
