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

export const StackTraceSchema = Type.Object(
  { exception: Type.Optional(Type.String({ description: 'The stack trace message. Required' })) },
  { ref: 'StackTrace', description: 'A stacktrace.' },
)

export type StackTrace = Static<typeof StackTraceSchema>

export const ANRSchema = Type.Object(
  { stackTrace: Type.Optional(StackTraceSchema) },
  { ref: 'ANR', description: 'Additional details for an ANR crash.' },
)

export type ANR = Static<typeof ANRSchema>

export const AndroidAppInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the app. Optional' })),
    packageName: Type.Optional(
      Type.String({ description: 'The package name of the app. Required.' }),
    ),
    versionCode: Type.Optional(
      Type.String({ description: 'The internal version code of the app. Optional.' }),
    ),
    versionName: Type.Optional(
      Type.String({ description: 'The version name of the app. Optional.' }),
    ),
  },
  { ref: 'AndroidAppInfo', description: 'Android app information.' },
)

export type AndroidAppInfo = Static<typeof AndroidAppInfoSchema>

export const AndroidInstrumentationTestSchema = Type.Object(
  {
    testPackageId: Type.Optional(
      Type.String({ description: 'The java package for the test to be executed. Required' }),
    ),
    testRunnerClass: Type.Optional(
      Type.String({ description: 'The InstrumentationTestRunner class. Required' }),
    ),
    testTargets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      }),
    ),
    useOrchestrator: Type.Optional(
      Type.Boolean({
        description:
          'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
      }),
    ),
  },
  {
    ref: 'AndroidInstrumentationTest',
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
  },
)

export type AndroidInstrumentationTest = Static<typeof AndroidInstrumentationTestSchema>

export const AndroidRoboTestSchema = Type.Object(
  {
    appInitialActivity: Type.Optional(
      Type.String({
        description: 'The initial activity that should be used to start the app. Optional',
      }),
    ),
    bootstrapPackageId: Type.Optional(
      Type.String({ description: 'The java package for the bootstrap. Optional' }),
    ),
    bootstrapRunnerClass: Type.Optional(
      Type.String({ description: 'The runner class for the bootstrap. Optional' }),
    ),
    maxDepth: Type.Optional(
      Type.Integer({
        description: 'The max depth of the traversal stack Robo can explore. Optional',
      }),
    ),
    maxSteps: Type.Optional(
      Type.Integer({
        description:
          'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
      }),
    ),
  },
  {
    ref: 'AndroidRoboTest',
    description:
      'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
  },
)

export type AndroidRoboTest = Static<typeof AndroidRoboTestSchema>

export const AndroidTestLoopSchema = Type.Object(
  {},
  {
    ref: 'AndroidTestLoop',
    description:
      'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
  },
)

export type AndroidTestLoop = Static<typeof AndroidTestLoopSchema>

export const DurationSchema = Type.Object(
  {
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
      }),
    ),
    seconds: Type.Optional(
      Type.String({
        description:
          'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
      }),
    ),
  },
  {
    ref: 'Duration',
    description:
      ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
  },
)

export type Duration = Static<typeof DurationSchema>

export const AndroidTestSchema = Type.Object(
  {
    androidAppInfo: Type.Optional(AndroidAppInfoSchema),
    androidInstrumentationTest: Type.Optional(AndroidInstrumentationTestSchema),
    androidRoboTest: Type.Optional(AndroidRoboTestSchema),
    androidTestLoop: Type.Optional(AndroidTestLoopSchema),
    testTimeout: Type.Optional(DurationSchema),
  },
  { ref: 'AndroidTest', description: 'An Android mobile test specification.' },
)

export type AndroidTest = Static<typeof AndroidTestSchema>

export const AnySchema = Type.Object(
  {
    typeUrl: Type.Optional(
      Type.String({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      }),
    ),
  },
  {
    ref: 'Any',
    description:
      ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
  },
)

export type Any = Static<typeof AnySchema>

export const AppStartTimeSchema = Type.Object(
  {
    fullyDrawnTime: Type.Optional(DurationSchema),
    initialDisplayTime: Type.Optional(DurationSchema),
  },
  { ref: 'AppStartTime' },
)

export type AppStartTime = Static<typeof AppStartTimeSchema>

export const AvailableDeepLinksSchema = Type.Object(
  {},
  { ref: 'AvailableDeepLinks', description: 'A suggestion to use deep links for a Robo run.' },
)

export type AvailableDeepLinks = Static<typeof AvailableDeepLinksSchema>

export const BasicPerfSampleSeriesSchema = Type.Object(
  {
    perfMetricType: Type.Optional(
      Type.Union([
        Type.Literal('perfMetricTypeUnspecified'),
        Type.Literal('memory'),
        Type.Literal('cpu'),
        Type.Literal('network'),
        Type.Literal('graphics'),
      ]),
    ),
    perfUnit: Type.Optional(
      Type.Union([
        Type.Literal('perfUnitUnspecified'),
        Type.Literal('kibibyte'),
        Type.Literal('percent'),
        Type.Literal('bytesPerSecond'),
        Type.Literal('framesPerSecond'),
        Type.Literal('byte'),
      ]),
    ),
    sampleSeriesLabel: Type.Optional(
      Type.Union([
        Type.Literal('sampleSeriesTypeUnspecified'),
        Type.Literal('memoryRssPrivate'),
        Type.Literal('memoryRssShared'),
        Type.Literal('memoryRssTotal'),
        Type.Literal('memoryTotal'),
        Type.Literal('cpuUser'),
        Type.Literal('cpuKernel'),
        Type.Literal('cpuTotal'),
        Type.Literal('ntBytesTransferred'),
        Type.Literal('ntBytesReceived'),
        Type.Literal('networkSent'),
        Type.Literal('networkReceived'),
        Type.Literal('graphicsFrameRate'),
      ]),
    ),
  },
  {
    ref: 'BasicPerfSampleSeries',
    description: 'Encapsulates the metadata for basic sample series represented by a line chart',
  },
)

export type BasicPerfSampleSeries = Static<typeof BasicPerfSampleSeriesSchema>

export const TimestampSchema = Type.Object(
  {
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
      }),
    ),
    seconds: Type.Optional(
      Type.String({
        description:
          'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
      }),
    ),
  },
  {
    ref: 'Timestamp',
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
  },
)

export type Timestamp = Static<typeof TimestampSchema>

export const PerfSampleSchema = Type.Object(
  {
    sampleTime: Type.Optional(TimestampSchema),
    value: Type.Optional(Type.Number({ description: 'Value observed' })),
  },
  {
    ref: 'PerfSample',
    description: 'Resource representing a single performance measure or data point',
  },
)

export type PerfSample = Static<typeof PerfSampleSchema>

export const BatchCreatePerfSamplesRequestSchema = Type.Object(
  {
    perfSamples: Type.Optional(
      Type.Array(PerfSampleSchema, {
        description: 'The set of PerfSamples to create should not include existing timestamps',
      }),
    ),
  },
  {
    ref: 'BatchCreatePerfSamplesRequest',
    description:
      'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
  },
)

export type BatchCreatePerfSamplesRequest = Static<typeof BatchCreatePerfSamplesRequestSchema>

export const BatchCreatePerfSamplesResponseSchema = Type.Object(
  { perfSamples: Type.Optional(Type.Array(PerfSampleSchema)) },
  { ref: 'BatchCreatePerfSamplesResponse' },
)

export type BatchCreatePerfSamplesResponse = Static<typeof BatchCreatePerfSamplesResponseSchema>

export const BlankScreenSchema = Type.Object(
  { screenId: Type.Optional(Type.String({ description: 'The screen id of the element' })) },
  {
    ref: 'BlankScreen',
    description:
      'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
  },
)

export type BlankScreen = Static<typeof BlankScreenSchema>

export const CPUInfoSchema = Type.Object(
  {
    cpuProcessor: Type.Optional(
      Type.String({
        description: "description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'",
      }),
    ),
    cpuSpeedInGhz: Type.Optional(Type.Number({ description: 'the CPU clock speed in GHz' })),
    numberOfCores: Type.Optional(Type.Integer({ description: 'the number of CPU cores' })),
  },
  { ref: 'CPUInfo' },
)

export type CPUInfo = Static<typeof CPUInfoSchema>

export const CrashDialogErrorSchema = Type.Object(
  {
    crashPackage: Type.Optional(
      Type.String({ description: 'The name of the package that caused the dialog.' }),
    ),
  },
  { ref: 'CrashDialogError', description: 'Crash dialog was detected during the test execution' },
)

export type CrashDialogError = Static<typeof CrashDialogErrorSchema>

export const DetectedAppSplashScreenSchema = Type.Object(
  {},
  {
    ref: 'DetectedAppSplashScreen',
    description:
      'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
  },
)

export type DetectedAppSplashScreen = Static<typeof DetectedAppSplashScreenSchema>

export const DeviceOutOfMemorySchema = Type.Object(
  {},
  { ref: 'DeviceOutOfMemory', description: 'A warning that device ran out of memory' },
)

export type DeviceOutOfMemory = Static<typeof DeviceOutOfMemorySchema>

export const EncounteredLoginScreenSchema = Type.Object(
  {
    distinctScreens: Type.Optional(
      Type.Integer({ description: 'Number of encountered distinct login screens.' }),
    ),
    screenIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Subset of login screens.' }),
    ),
  },
  {
    ref: 'EncounteredLoginScreen',
    description: 'Additional details about encountered login screens.',
  },
)

export type EncounteredLoginScreen = Static<typeof EncounteredLoginScreenSchema>

export const EncounteredNonAndroidUiWidgetScreenSchema = Type.Object(
  {
    distinctScreens: Type.Optional(
      Type.Integer({
        description: 'Number of encountered distinct screens with non Android UI widgets.',
      }),
    ),
    screenIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Subset of screens which contain non Android UI widgets.',
      }),
    ),
  },
  {
    ref: 'EncounteredNonAndroidUiWidgetScreen',
    description:
      'Additional details about encountered screens with elements that are not Android UI widgets.',
  },
)

export type EncounteredNonAndroidUiWidgetScreen = Static<
  typeof EncounteredNonAndroidUiWidgetScreenSchema
>

export const EnvironmentDimensionValueEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'EnvironmentDimensionValueEntry' },
)

export type EnvironmentDimensionValueEntry = Static<typeof EnvironmentDimensionValueEntrySchema>

export const FailureDetailSchema = Type.Object(
  {
    crashed: Type.Optional(
      Type.Boolean({
        description: 'If the failure was severe because the system (app) under test crashed.',
      }),
    ),
    deviceOutOfMemory: Type.Optional(
      Type.Boolean({
        description: 'If the device ran out of memory during a test, causing the test to crash.',
      }),
    ),
    failedRoboscript: Type.Optional(
      Type.Boolean({
        description:
          'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
      }),
    ),
    notInstalled: Type.Optional(
      Type.Boolean({
        description:
          'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
      }),
    ),
    otherNativeCrash: Type.Optional(
      Type.Boolean({
        description: 'If a native process (including any other than the app) crashed.',
      }),
    ),
    timedOut: Type.Optional(
      Type.Boolean({
        description: 'If the test overran some time limit, and that is why it failed.',
      }),
    ),
    unableToCrawl: Type.Optional(
      Type.Boolean({
        description:
          'If the robo was unable to crawl the app; perhaps because the app did not start.',
      }),
    ),
  },
  { ref: 'FailureDetail', description: 'Details for an outcome with a FAILURE outcome summary.' },
)

export type FailureDetail = Static<typeof FailureDetailSchema>

export const InconclusiveDetailSchema = Type.Object(
  {
    abortedByUser: Type.Optional(
      Type.Boolean({
        description:
          'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
      }),
    ),
    hasErrorLogs: Type.Optional(
      Type.Boolean({
        description:
          'If results are being provided to the user in certain cases of infrastructure failures',
      }),
    ),
    infrastructureFailure: Type.Optional(
      Type.Boolean({
        description:
          'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
      }),
    ),
  },
  {
    ref: 'InconclusiveDetail',
    description: 'Details for an outcome with an INCONCLUSIVE outcome summary.',
  },
)

export type InconclusiveDetail = Static<typeof InconclusiveDetailSchema>

export const SkippedDetailSchema = Type.Object(
  {
    incompatibleAppVersion: Type.Optional(
      Type.Boolean({ description: "If the App doesn't support the specific API level." }),
    ),
    incompatibleArchitecture: Type.Optional(
      Type.Boolean({
        description: "If the App doesn't run on the specific architecture, for example, x86.",
      }),
    ),
    incompatibleDevice: Type.Optional(
      Type.Boolean({
        description: "If the requested OS version doesn't run on the specific device model.",
      }),
    ),
  },
  { ref: 'SkippedDetail', description: 'Details for an outcome with a SKIPPED outcome summary.' },
)

export type SkippedDetail = Static<typeof SkippedDetailSchema>

export const SuccessDetailSchema = Type.Object(
  {
    otherNativeCrash: Type.Optional(
      Type.Boolean({ description: 'If a native process other than the app crashed.' }),
    ),
  },
  {
    ref: 'SuccessDetail',
    description: 'Details for an outcome with a SUCCESS outcome summary. LINT.IfChange',
  },
)

export type SuccessDetail = Static<typeof SuccessDetailSchema>

export const OutcomeSchema = Type.Object(
  {
    failureDetail: Type.Optional(FailureDetailSchema),
    inconclusiveDetail: Type.Optional(InconclusiveDetailSchema),
    skippedDetail: Type.Optional(SkippedDetailSchema),
    successDetail: Type.Optional(SuccessDetailSchema),
    summary: Type.Optional(
      Type.Union(
        [
          Type.Literal('unset'),
          Type.Literal('success'),
          Type.Literal('failure'),
          Type.Literal('inconclusive'),
          Type.Literal('skipped'),
          Type.Literal('flaky'),
        ],
        { description: 'The simplest way to interpret a result. Required' },
      ),
    ),
  },
  { ref: 'Outcome', description: 'Interprets a result so that humans and machines can act on it.' },
)

export type Outcome = Static<typeof OutcomeSchema>

export const FileReferenceSchema = Type.Object(
  {
    fileUri: Type.Optional(
      Type.String({
        description:
          'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
      }),
    ),
  },
  { ref: 'FileReference', description: 'A reference to a file.' },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const TestSuiteOverviewSchema = Type.Object(
  {
    elapsedTime: Type.Optional(DurationSchema),
    errorCount: Type.Optional(
      Type.Integer({
        description:
          'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    failureCount: Type.Optional(
      Type.Integer({
        description:
          'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
      }),
    ),
    flakyCount: Type.Optional(
      Type.Integer({
        description:
          'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the test suite. - In create/response: always set - In update request: never',
      }),
    ),
    skippedCount: Type.Optional(
      Type.Integer({
        description:
          'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    totalCount: Type.Optional(
      Type.Integer({
        description:
          'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    xmlSource: Type.Optional(FileReferenceSchema),
  },
  {
    ref: 'TestSuiteOverview',
    description:
      'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
  },
)

export type TestSuiteOverview = Static<typeof TestSuiteOverviewSchema>

export const MergedResultSchema = Type.Object(
  {
    outcome: Type.Optional(OutcomeSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownState'),
          Type.Literal('pending'),
          Type.Literal('inProgress'),
          Type.Literal('complete'),
        ],
        { description: 'State of the resource' },
      ),
    ),
    testSuiteOverviews: Type.Optional(
      Type.Array(TestSuiteOverviewSchema, {
        description:
          'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
      }),
    ),
  },
  {
    ref: 'MergedResult',
    description:
      'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
  },
)

export type MergedResult = Static<typeof MergedResultSchema>

export const ResultsStorageSchema = Type.Object(
  {
    resultsStoragePath: Type.Optional(FileReferenceSchema),
    xunitXmlFile: Type.Optional(FileReferenceSchema),
  },
  { ref: 'ResultsStorage', description: 'The storage for test results.' },
)

export type ResultsStorage = Static<typeof ResultsStorageSchema>

export const StepSummarySchema = Type.Object(
  {},
  { ref: 'StepSummary', description: 'Lightweight summary of a step within this execution.' },
)

export type StepSummary = Static<typeof StepSummarySchema>

export const ShardSummarySchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Array(StepSummarySchema, {
        description:
          'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
      }),
    ),
    shardResult: Type.Optional(MergedResultSchema),
  },
  { ref: 'ShardSummary', description: 'Result summary for a shard in an environment.' },
)

export type ShardSummary = Static<typeof ShardSummarySchema>

export const EnvironmentSchema = Type.Object(
  {
    completionTime: Type.Optional(TimestampSchema),
    creationTime: Type.Optional(TimestampSchema),
    dimensionValue: Type.Optional(
      Type.Array(EnvironmentDimensionValueEntrySchema, {
        description:
          'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
      }),
    ),
    environmentId: Type.Optional(Type.String({ description: 'Output only. An Environment id.' })),
    environmentResult: Type.Optional(MergedResultSchema),
    executionId: Type.Optional(Type.String({ description: 'Output only. An Execution id.' })),
    historyId: Type.Optional(Type.String({ description: 'Output only. A History id.' })),
    projectId: Type.Optional(Type.String({ description: 'Output only. A Project id.' })),
    resultsStorage: Type.Optional(ResultsStorageSchema),
    shardSummaries: Type.Optional(
      Type.Array(ShardSummarySchema, {
        description:
          'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
      }),
    ),
  },
  {
    ref: 'Environment',
    description:
      'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const MatrixDimensionDefinitionSchema = Type.Object(
  {},
  {
    ref: 'MatrixDimensionDefinition',
    description: 'One dimension of the matrix of different runs of a step.',
  },
)

export type MatrixDimensionDefinition = Static<typeof MatrixDimensionDefinitionSchema>

export const IosAppInfoSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the app. Required' })) },
  { ref: 'IosAppInfo', description: 'iOS app information' },
)

export type IosAppInfo = Static<typeof IosAppInfoSchema>

export const IosRoboTestSchema = Type.Object(
  {},
  { ref: 'IosRoboTest', description: 'A Robo test for an iOS application.' },
)

export type IosRoboTest = Static<typeof IosRoboTestSchema>

export const IosTestLoopSchema = Type.Object(
  { bundleId: Type.Optional(Type.String({ description: 'Bundle ID of the app.' })) },
  { ref: 'IosTestLoop', description: 'A game loop test of an iOS application.' },
)

export type IosTestLoop = Static<typeof IosTestLoopSchema>

export const IosXcTestSchema = Type.Object(
  {
    bundleId: Type.Optional(Type.String({ description: 'Bundle ID of the app.' })),
    xcodeVersion: Type.Optional(
      Type.String({ description: 'Xcode version that the test was run with.' }),
    ),
  },
  { ref: 'IosXcTest', description: 'A test of an iOS application that uses the XCTest framework.' },
)

export type IosXcTest = Static<typeof IosXcTestSchema>

export const IosTestSchema = Type.Object(
  {
    iosAppInfo: Type.Optional(IosAppInfoSchema),
    iosRoboTest: Type.Optional(IosRoboTestSchema),
    iosTestLoop: Type.Optional(IosTestLoopSchema),
    iosXcTest: Type.Optional(IosXcTestSchema),
    testTimeout: Type.Optional(DurationSchema),
  },
  { ref: 'IosTest', description: 'A iOS mobile test specification' },
)

export type IosTest = Static<typeof IosTestSchema>

export const SpecificationSchema = Type.Object(
  { androidTest: Type.Optional(AndroidTestSchema), iosTest: Type.Optional(IosTestSchema) },
  { ref: 'Specification', description: 'The details about how to run the execution.' },
)

export type Specification = Static<typeof SpecificationSchema>

export const ExecutionSchema = Type.Object(
  {
    completionTime: Type.Optional(TimestampSchema),
    creationTime: Type.Optional(TimestampSchema),
    dimensionDefinitions: Type.Optional(
      Type.Array(MatrixDimensionDefinitionSchema, {
        description:
          'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
      }),
    ),
    executionId: Type.Optional(
      Type.String({
        description:
          'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
      }),
    ),
    outcome: Type.Optional(OutcomeSchema),
    specification: Type.Optional(SpecificationSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownState'),
          Type.Literal('pending'),
          Type.Literal('inProgress'),
          Type.Literal('complete'),
        ],
        {
          description:
            'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
        },
      ),
    ),
    testExecutionMatrixId: Type.Optional(
      Type.String({
        description:
          'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
      }),
    ),
  },
  {
    ref: 'Execution',
    description:
      'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
  },
)

export type Execution = Static<typeof ExecutionSchema>

export const FailedToInstallSchema = Type.Object(
  {},
  { ref: 'FailedToInstall', description: 'Failed to install the APK.' },
)

export type FailedToInstall = Static<typeof FailedToInstallSchema>

export const FatalExceptionSchema = Type.Object(
  { stackTrace: Type.Optional(StackTraceSchema) },
  { ref: 'FatalException', description: 'Additional details for a fatal exception.' },
)

export type FatalException = Static<typeof FatalExceptionSchema>

export const GraphicsStatsBucketSchema = Type.Object(
  {
    frameCount: Type.Optional(Type.String({ description: 'Number of frames in the bucket.' })),
    renderMillis: Type.Optional(
      Type.String({ description: 'Lower bound of render time in milliseconds.' }),
    ),
  },
  { ref: 'GraphicsStatsBucket' },
)

export type GraphicsStatsBucket = Static<typeof GraphicsStatsBucketSchema>

export const GraphicsStatsSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(GraphicsStatsBucketSchema, {
        description:
          'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
      }),
    ),
    highInputLatencyCount: Type.Optional(
      Type.String({ description: 'Total "high input latency" events.' }),
    ),
    jankyFrames: Type.Optional(
      Type.String({
        description: 'Total frames with slow render time. Should be <= total_frames.',
      }),
    ),
    missedVsyncCount: Type.Optional(Type.String({ description: 'Total "missed vsync" events.' })),
    p50Millis: Type.Optional(
      Type.String({ description: '50th percentile frame render time in milliseconds.' }),
    ),
    p90Millis: Type.Optional(
      Type.String({ description: '90th percentile frame render time in milliseconds.' }),
    ),
    p95Millis: Type.Optional(
      Type.String({ description: '95th percentile frame render time in milliseconds.' }),
    ),
    p99Millis: Type.Optional(
      Type.String({ description: '99th percentile frame render time in milliseconds.' }),
    ),
    slowBitmapUploadCount: Type.Optional(
      Type.String({ description: 'Total "slow bitmap upload" events.' }),
    ),
    slowDrawCount: Type.Optional(Type.String({ description: 'Total "slow draw" events.' })),
    slowUiThreadCount: Type.Optional(
      Type.String({ description: 'Total "slow UI thread" events.' }),
    ),
    totalFrames: Type.Optional(Type.String({ description: 'Total frames rendered by package.' })),
  },
  {
    ref: 'GraphicsStats',
    description:
      "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
  },
)

export type GraphicsStats = Static<typeof GraphicsStatsSchema>

export const HistorySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
      }),
    ),
    historyId: Type.Optional(
      Type.String({
        description:
          'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
      }),
    ),
    testPlatform: Type.Optional(
      Type.Union([Type.Literal('unknownPlatform'), Type.Literal('android'), Type.Literal('ios')], {
        description:
          'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
      }),
    ),
  },
  {
    ref: 'History',
    description:
      'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
  },
)

export type History = Static<typeof HistorySchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const TestCaseReferenceSchema = Type.Object(
  {
    className: Type.Optional(Type.String({ description: 'The name of the class.' })),
    name: Type.Optional(Type.String({ description: 'The name of the test case. Required.' })),
    testSuiteName: Type.Optional(
      Type.String({ description: 'The name of the test suite to which this test case belongs.' }),
    ),
  },
  {
    ref: 'TestCaseReference',
    description:
      'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
  },
)

export type TestCaseReference = Static<typeof TestCaseReferenceSchema>

export const ToolOutputReferenceSchema = Type.Object(
  {
    creationTime: Type.Optional(TimestampSchema),
    output: Type.Optional(FileReferenceSchema),
    testCase: Type.Optional(TestCaseReferenceSchema),
  },
  { ref: 'ToolOutputReference', description: 'A reference to a ToolExecution output file.' },
)

export type ToolOutputReference = Static<typeof ToolOutputReferenceSchema>

export const ThumbnailSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({ description: 'The thumbnail\'s content type, i.e. "image/png". Always set.' }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
      }),
    ),
    heightPx: Type.Optional(
      Type.Integer({ description: 'The height of the thumbnail, in pixels. Always set.' }),
    ),
    widthPx: Type.Optional(
      Type.Integer({ description: 'The width of the thumbnail, in pixels. Always set.' }),
    ),
  },
  { ref: 'Thumbnail', description: 'A single thumbnail, with its size and format.' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const ImageSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    sourceImage: Type.Optional(ToolOutputReferenceSchema),
    stepId: Type.Optional(
      Type.String({ description: 'The step to which the image is attached. Always set.' }),
    ),
    thumbnail: Type.Optional(ThumbnailSchema),
  },
  { ref: 'Image', description: 'An image, with a link to the main image and a thumbnail.' },
)

export type Image = Static<typeof ImageSchema>

export const InAppPurchasesFoundSchema = Type.Object(
  {
    inAppPurchasesFlowsExplored: Type.Optional(
      Type.Integer({
        description:
          'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
      }),
    ),
    inAppPurchasesFlowsStarted: Type.Optional(
      Type.Integer({ description: 'The total number of in-app purchases flows started.' }),
    ),
  },
  {
    ref: 'InAppPurchasesFound',
    description: 'Additional details of in-app purchases encountered during the crawl.',
  },
)

export type InAppPurchasesFound = Static<typeof InAppPurchasesFoundSchema>

export const IndividualOutcomeSchema = Type.Object(
  {
    multistepNumber: Type.Optional(
      Type.Integer({
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      }),
    ),
    outcomeSummary: Type.Optional(
      Type.Union([
        Type.Literal('unset'),
        Type.Literal('success'),
        Type.Literal('failure'),
        Type.Literal('inconclusive'),
        Type.Literal('skipped'),
        Type.Literal('flaky'),
      ]),
    ),
    runDuration: Type.Optional(DurationSchema),
    stepId: Type.Optional(Type.String()),
  },
  {
    ref: 'IndividualOutcome',
    description:
      'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
  },
)

export type IndividualOutcome = Static<typeof IndividualOutcomeSchema>

export const InsufficientCoverageSchema = Type.Object(
  {},
  {
    ref: 'InsufficientCoverage',
    description: 'A warning that Robo did not crawl potentially important parts of the app.',
  },
)

export type InsufficientCoverage = Static<typeof InsufficientCoverageSchema>

export const IosAppCrashedSchema = Type.Object(
  { stackTrace: Type.Optional(StackTraceSchema) },
  { ref: 'IosAppCrashed', description: 'Additional details for an iOS app crash.' },
)

export type IosAppCrashed = Static<typeof IosAppCrashedSchema>

export const LauncherActivityNotFoundSchema = Type.Object(
  {},
  {
    ref: 'LauncherActivityNotFound',
    description: 'Failed to find the launcher activity of an app.',
  },
)

export type LauncherActivityNotFound = Static<typeof LauncherActivityNotFoundSchema>

export const ListEnvironmentsResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(EnvironmentSchema, { description: 'Environments. Always set.' }),
    ),
    executionId: Type.Optional(Type.String({ description: 'A Execution id Always set.' })),
    historyId: Type.Optional(Type.String({ description: 'A History id. Always set.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
      }),
    ),
    projectId: Type.Optional(Type.String({ description: 'A Project id. Always set.' })),
  },
  {
    ref: 'ListEnvironmentsResponse',
    description: 'Response message for EnvironmentService.ListEnvironments.',
  },
)

export type ListEnvironmentsResponse = Static<typeof ListEnvironmentsResponseSchema>

export const ListExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(
      Type.Array(ExecutionSchema, { description: 'Executions. Always set.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
      }),
    ),
  },
  { ref: 'ListExecutionsResponse' },
)

export type ListExecutionsResponse = Static<typeof ListExecutionsResponseSchema>

export const ListHistoriesResponseSchema = Type.Object(
  {
    histories: Type.Optional(Type.Array(HistorySchema, { description: 'Histories.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
      }),
    ),
  },
  { ref: 'ListHistoriesResponse', description: 'Response message for HistoryService.List' },
)

export type ListHistoriesResponse = Static<typeof ListHistoriesResponseSchema>

export const PerfSampleSeriesSchema = Type.Object(
  {
    basicPerfSampleSeries: Type.Optional(BasicPerfSampleSeriesSchema),
    executionId: Type.Optional(
      Type.String({ description: 'A tool results execution ID. @OutputOnly' }),
    ),
    historyId: Type.Optional(
      Type.String({ description: 'A tool results history ID. @OutputOnly' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'The cloud project @OutputOnly' })),
    sampleSeriesId: Type.Optional(Type.String({ description: 'A sample series id @OutputOnly' })),
    stepId: Type.Optional(Type.String({ description: 'A tool results step ID. @OutputOnly' })),
  },
  {
    ref: 'PerfSampleSeries',
    description: 'Resource representing a collection of performance samples (or data points)',
  },
)

export type PerfSampleSeries = Static<typeof PerfSampleSeriesSchema>

export const ListPerfSampleSeriesResponseSchema = Type.Object(
  {
    perfSampleSeries: Type.Optional(
      Type.Array(PerfSampleSeriesSchema, {
        description: 'The resulting PerfSampleSeries sorted by id',
      }),
    ),
  },
  { ref: 'ListPerfSampleSeriesResponse' },
)

export type ListPerfSampleSeriesResponse = Static<typeof ListPerfSampleSeriesResponseSchema>

export const ListPerfSamplesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
      }),
    ),
    perfSamples: Type.Optional(Type.Array(PerfSampleSchema)),
  },
  { ref: 'ListPerfSamplesResponse' },
)

export type ListPerfSamplesResponse = Static<typeof ListPerfSamplesResponseSchema>

export const ScreenSchema = Type.Object(
  {
    fileReference: Type.Optional(
      Type.String({ description: 'File reference of the png file. Required.' }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'Locale of the device that the screenshot was taken on. Required.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'Model of the device that the screenshot was taken on. Required.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'OS version of the device that the screenshot was taken on. Required.',
      }),
    ),
  },
  { ref: 'Screen' },
)

export type Screen = Static<typeof ScreenSchema>

export const ScreenshotClusterSchema = Type.Object(
  {
    activity: Type.Optional(
      Type.String({
        description: 'A string that describes the activity of every screen in the cluster.',
      }),
    ),
    clusterId: Type.Optional(
      Type.String({ description: 'A unique identifier for the cluster. @OutputOnly' }),
    ),
    keyScreen: Type.Optional(ScreenSchema),
    screens: Type.Optional(Type.Array(ScreenSchema, { description: 'Full list of screens.' })),
  },
  { ref: 'ScreenshotCluster' },
)

export type ScreenshotCluster = Static<typeof ScreenshotClusterSchema>

export const ListScreenshotClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(ScreenshotClusterSchema, {
        description: 'The set of clusters associated with an execution Always set',
      }),
    ),
  },
  { ref: 'ListScreenshotClustersResponse' },
)

export type ListScreenshotClustersResponse = Static<typeof ListScreenshotClustersResponseSchema>

export const SafeHtmlProtoSchema = Type.Object(
  {
    privateDoNotAccessOrElseSafeHtmlWrappedValue: Type.Optional(
      Type.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    ref: 'SafeHtmlProto',
    description:
      "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
  },
)

export type SafeHtmlProto = Static<typeof SafeHtmlProtoSchema>

export const RegionProtoSchema = Type.Object(
  {
    heightPx: Type.Optional(Type.Integer({ description: 'The height, in pixels. Always set.' })),
    leftPx: Type.Optional(
      Type.Integer({ description: 'The left side of the rectangle, in pixels. Always set.' }),
    ),
    topPx: Type.Optional(
      Type.Integer({ description: 'The top of the rectangle, in pixels. Always set.' }),
    ),
    widthPx: Type.Optional(Type.Integer({ description: 'The width, in pixels. Always set.' })),
  },
  { ref: 'RegionProto', description: 'A rectangular region.' },
)

export type RegionProto = Static<typeof RegionProtoSchema>

export const SuggestionProtoSchema = Type.Object(
  {
    helpUrl: Type.Optional(
      Type.String({
        description:
          'Reference to a help center article concerning this type of suggestion. Always set.',
      }),
    ),
    longMessage: Type.Optional(SafeHtmlProtoSchema),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownPriority'),
          Type.Literal('error'),
          Type.Literal('warning'),
          Type.Literal('info'),
        ],
        { description: 'Relative importance of a suggestion. Always set.' },
      ),
    ),
    pseudoResourceId: Type.Optional(
      Type.String({
        description:
          'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
      }),
    ),
    region: Type.Optional(RegionProtoSchema),
    resourceName: Type.Optional(
      Type.String({
        description: 'Reference to a view element, identified by its resource name, if it has one.',
      }),
    ),
    screenId: Type.Optional(
      Type.String({
        description:
          'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
      }),
    ),
    secondaryPriority: Type.Optional(
      Type.Number({
        description:
          'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
      }),
    ),
    shortMessage: Type.Optional(SafeHtmlProtoSchema),
    title: Type.Optional(
      Type.String({
        description:
          "General title for the suggestion, in the user's language, without markup. Always set.",
      }),
    ),
  },
  { ref: 'SuggestionProto' },
)

export type SuggestionProto = Static<typeof SuggestionProtoSchema>

export const SuggestionClusterProtoSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownCategory'),
          Type.Literal('contentLabeling'),
          Type.Literal('touchTargetSize'),
          Type.Literal('lowContrast'),
          Type.Literal('implementation'),
        ],
        { description: 'Category in which these types of suggestions should appear. Always set.' },
      ),
    ),
    suggestions: Type.Optional(
      Type.Array(SuggestionProtoSchema, {
        description:
          'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
      }),
    ),
  },
  {
    ref: 'SuggestionClusterProto',
    description:
      "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
  },
)

export type SuggestionClusterProto = Static<typeof SuggestionClusterProtoSchema>

export const ListStepAccessibilityClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(SuggestionClusterProtoSchema, {
        description:
          'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
      }),
    ),
  },
  {
    ref: 'ListStepAccessibilityClustersResponse',
    description: 'Response message for AccessibilityService.ListStepAccessibilityClusters.',
  },
)

export type ListStepAccessibilityClustersResponse = Static<
  typeof ListStepAccessibilityClustersResponseSchema
>

export const ListStepThumbnailsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
      }),
    ),
    thumbnails: Type.Optional(
      Type.Array(ImageSchema, {
        description:
          'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
      }),
    ),
  },
  {
    ref: 'ListStepThumbnailsResponse',
    description: 'A response containing the thumbnails in a step.',
  },
)

export type ListStepThumbnailsResponse = Static<typeof ListStepThumbnailsResponseSchema>

export const StepDimensionValueEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'StepDimensionValueEntry' },
)

export type StepDimensionValueEntry = Static<typeof StepDimensionValueEntrySchema>

export const StepLabelsEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'StepLabelsEntry' },
)

export type StepLabelsEntry = Static<typeof StepLabelsEntrySchema>

export const PrimaryStepSchema = Type.Object(
  {
    individualOutcome: Type.Optional(
      Type.Array(IndividualOutcomeSchema, {
        description: 'Step Id and outcome of each individual step.',
      }),
    ),
    rollUp: Type.Optional(
      Type.Union(
        [
          Type.Literal('unset'),
          Type.Literal('success'),
          Type.Literal('failure'),
          Type.Literal('inconclusive'),
          Type.Literal('skipped'),
          Type.Literal('flaky'),
        ],
        {
          description:
            'Rollup test status of multiple steps that were run with the same configuration as a group.',
        },
      ),
    ),
  },
  {
    ref: 'PrimaryStep',
    description:
      'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
  },
)

export type PrimaryStep = Static<typeof PrimaryStepSchema>

export const MultiStepSchema = Type.Object(
  {
    multistepNumber: Type.Optional(
      Type.Integer({
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      }),
    ),
    primaryStep: Type.Optional(PrimaryStepSchema),
    primaryStepId: Type.Optional(
      Type.String({
        description: 'Step Id of the primary (original) step, which might be this step.',
      }),
    ),
  },
  {
    ref: 'MultiStep',
    description: 'Details when multiple steps are run with the same configuration as a group.',
  },
)

export type MultiStep = Static<typeof MultiStepSchema>

export const TestIssueSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [Type.Literal('unspecifiedCategory'), Type.Literal('common'), Type.Literal('robo')],
        { description: 'Category of issue. Required.' },
      ),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description: 'A brief human-readable message describing the issue. Required.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('unspecifiedSeverity'),
          Type.Literal('info'),
          Type.Literal('suggestion'),
          Type.Literal('warning'),
          Type.Literal('severe'),
        ],
        { description: 'Severity of issue. Required.' },
      ),
    ),
    stackTrace: Type.Optional(StackTraceSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('unspecifiedType'),
          Type.Literal('fatalException'),
          Type.Literal('nativeCrash'),
          Type.Literal('anr'),
          Type.Literal('unusedRoboDirective'),
          Type.Literal('compatibleWithOrchestrator'),
          Type.Literal('launcherActivityNotFound'),
          Type.Literal('startActivityNotFound'),
          Type.Literal('incompleteRoboScriptExecution'),
          Type.Literal('completeRoboScriptExecution'),
          Type.Literal('failedToInstall'),
          Type.Literal('availableDeepLinks'),
          Type.Literal('nonSdkApiUsageViolation'),
          Type.Literal('nonSdkApiUsageReport'),
          Type.Literal('encounteredNonAndroidUiWidgetScreen'),
          Type.Literal('encounteredLoginScreen'),
          Type.Literal('performedGoogleLogin'),
          Type.Literal('iosException'),
          Type.Literal('iosCrash'),
          Type.Literal('performedMonkeyActions'),
          Type.Literal('usedRoboDirective'),
          Type.Literal('usedRoboIgnoreDirective'),
          Type.Literal('insufficientCoverage'),
          Type.Literal('inAppPurchases'),
          Type.Literal('crashDialogError'),
          Type.Literal('uiElementsTooDeep'),
          Type.Literal('blankScreen'),
          Type.Literal('overlappingUiElements'),
          Type.Literal('unityException'),
          Type.Literal('deviceOutOfMemory'),
          Type.Literal('logcatCollectionError'),
          Type.Literal('detectedAppSplashScreen'),
        ],
        { description: 'Type of issue. Required.' },
      ),
    ),
    warning: Type.Optional(AnySchema),
  },
  { ref: 'TestIssue', description: 'An issue detected occurring during a test execution.' },
)

export type TestIssue = Static<typeof TestIssueSchema>

export const TestTimingSchema = Type.Object(
  { testProcessDuration: Type.Optional(DurationSchema) },
  { ref: 'TestTiming', description: 'Testing timing break down to know phases.' },
)

export type TestTiming = Static<typeof TestTimingSchema>

export const ToolExitCodeSchema = Type.Object(
  {
    number: Type.Optional(
      Type.Integer({
        description:
          'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
      }),
    ),
  },
  { ref: 'ToolExitCode', description: 'Exit code from a tool execution.' },
)

export type ToolExitCode = Static<typeof ToolExitCodeSchema>

export const ToolExecutionSchema = Type.Object(
  {
    commandLineArguments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
      }),
    ),
    exitCode: Type.Optional(ToolExitCodeSchema),
    toolLogs: Type.Optional(
      Type.Array(FileReferenceSchema, {
        description:
          'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      }),
    ),
    toolOutputs: Type.Optional(
      Type.Array(ToolOutputReferenceSchema, {
        description:
          'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      }),
    ),
  },
  {
    ref: 'ToolExecution',
    description:
      'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
  },
)

export type ToolExecution = Static<typeof ToolExecutionSchema>

export const TestExecutionStepSchema = Type.Object(
  {
    testIssues: Type.Optional(
      Type.Array(TestIssueSchema, {
        description:
          'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
      }),
    ),
    testSuiteOverviews: Type.Optional(
      Type.Array(TestSuiteOverviewSchema, {
        description:
          'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
      }),
    ),
    testTiming: Type.Optional(TestTimingSchema),
    toolExecution: Type.Optional(ToolExecutionSchema),
  },
  {
    ref: 'TestExecutionStep',
    description:
      "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
  },
)

export type TestExecutionStep = Static<typeof TestExecutionStepSchema>

export const ToolExecutionStepSchema = Type.Object(
  { toolExecution: Type.Optional(ToolExecutionSchema) },
  {
    ref: 'ToolExecutionStep',
    description:
      'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
  },
)

export type ToolExecutionStep = Static<typeof ToolExecutionStepSchema>

export const StepSchema = Type.Object(
  {
    completionTime: Type.Optional(TimestampSchema),
    creationTime: Type.Optional(TimestampSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
      }),
    ),
    deviceUsageDuration: Type.Optional(DurationSchema),
    dimensionValue: Type.Optional(
      Type.Array(StepDimensionValueEntrySchema, {
        description:
          "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
      }),
    ),
    hasImages: Type.Optional(
      Type.Boolean({
        description:
          'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
      }),
    ),
    labels: Type.Optional(
      Type.Array(StepLabelsEntrySchema, {
        description:
          "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
      }),
    ),
    multiStep: Type.Optional(MultiStepSchema),
    name: Type.Optional(
      Type.String({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
      }),
    ),
    outcome: Type.Optional(OutcomeSchema),
    runDuration: Type.Optional(DurationSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknownState'),
          Type.Literal('pending'),
          Type.Literal('inProgress'),
          Type.Literal('complete'),
        ],
        {
          description:
            'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
        },
      ),
    ),
    stepId: Type.Optional(
      Type.String({
        description:
          'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
      }),
    ),
    testExecutionStep: Type.Optional(TestExecutionStepSchema),
    toolExecutionStep: Type.Optional(ToolExecutionStepSchema),
  },
  {
    ref: 'Step',
    description:
      "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
  },
)

export type Step = Static<typeof StepSchema>

export const ListStepsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
      }),
    ),
    steps: Type.Optional(Type.Array(StepSchema, { description: 'Steps.' })),
  },
  { ref: 'ListStepsResponse', description: 'Response message for StepService.List.' },
)

export type ListStepsResponse = Static<typeof ListStepsResponseSchema>

export const TestCaseSchema = Type.Object(
  {
    elapsedTime: Type.Optional(DurationSchema),
    endTime: Type.Optional(TimestampSchema),
    skippedMessage: Type.Optional(
      Type.String({
        description: 'Why the test case was skipped. Present only for skipped test case',
      }),
    ),
    stackTraces: Type.Optional(
      Type.Array(StackTraceSchema, {
        description:
          'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
      }),
    ),
    startTime: Type.Optional(TimestampSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('passed'),
          Type.Literal('failed'),
          Type.Literal('error'),
          Type.Literal('skipped'),
          Type.Literal('flaky'),
        ],
        { description: 'The status of the test case. Required.' },
      ),
    ),
    testCaseId: Type.Optional(
      Type.String({ description: 'A unique identifier within a Step for this Test Case.' }),
    ),
    testCaseReference: Type.Optional(TestCaseReferenceSchema),
    toolOutputs: Type.Optional(
      Type.Array(ToolOutputReferenceSchema, {
        description:
          'References to opaque files of any format output by the tool execution. @OutputOnly',
      }),
    ),
  },
  { ref: 'TestCase' },
)

export type TestCase = Static<typeof TestCaseSchema>

export const ListTestCasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String()),
    testCases: Type.Optional(Type.Array(TestCaseSchema, { description: 'List of test cases.' })),
  },
  { ref: 'ListTestCasesResponse', description: 'Response message for StepService.ListTestCases.' },
)

export type ListTestCasesResponse = Static<typeof ListTestCasesResponseSchema>

export const LogcatCollectionErrorSchema = Type.Object(
  {},
  {
    ref: 'LogcatCollectionError',
    description: 'A warning that there were issues in logcat collection.',
  },
)

export type LogcatCollectionError = Static<typeof LogcatCollectionErrorSchema>

export const MemoryInfoSchema = Type.Object(
  {
    memoryCapInKibibyte: Type.Optional(
      Type.String({ description: 'Maximum memory that can be allocated to the process in KiB' }),
    ),
    memoryTotalInKibibyte: Type.Optional(
      Type.String({ description: 'Total memory available on the device in KiB' }),
    ),
  },
  { ref: 'MemoryInfo' },
)

export type MemoryInfo = Static<typeof MemoryInfoSchema>

export const NativeCrashSchema = Type.Object(
  { stackTrace: Type.Optional(StackTraceSchema) },
  { ref: 'NativeCrash', description: 'Additional details for a native crash.' },
)

export type NativeCrash = Static<typeof NativeCrashSchema>

export const PendingGoogleUpdateInsightSchema = Type.Object(
  {
    nameOfGoogleLibrary: Type.Optional(
      Type.String({
        description: 'The name of the Google-provided library with the non-SDK API dependency.',
      }),
    ),
  },
  {
    ref: 'PendingGoogleUpdateInsight',
    description:
      'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
  },
)

export type PendingGoogleUpdateInsight = Static<typeof PendingGoogleUpdateInsightSchema>

export const UpgradeInsightSchema = Type.Object(
  {
    packageName: Type.Optional(
      Type.String({ description: 'The name of the package to be upgraded.' }),
    ),
    upgradeToVersion: Type.Optional(
      Type.String({
        description:
          'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
      }),
    ),
  },
  {
    ref: 'UpgradeInsight',
    description:
      'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
  },
)

export type UpgradeInsight = Static<typeof UpgradeInsightSchema>

export const NonSdkApiInsightSchema = Type.Object(
  {
    exampleTraceMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional sample stack traces, for which this insight applies (there should be at least one).',
      }),
    ),
    matcherId: Type.Optional(
      Type.String({
        description:
          'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
      }),
    ),
    pendingGoogleUpdateInsight: Type.Optional(PendingGoogleUpdateInsightSchema),
    upgradeInsight: Type.Optional(UpgradeInsightSchema),
  },
  {
    ref: 'NonSdkApiInsight',
    description: 'Non-SDK API insights (to address debugging solutions).',
  },
)

export type NonSdkApiInsight = Static<typeof NonSdkApiInsightSchema>

export const NonSdkApiSchema = Type.Object(
  {
    apiSignature: Type.Optional(Type.String({ description: 'The signature of the Non-SDK API' })),
    exampleStackTraces: Type.Optional(
      Type.Array(Type.String(), { description: 'Example stack traces of this API being called.' }),
    ),
    insights: Type.Optional(
      Type.Array(NonSdkApiInsightSchema, {
        description: 'Optional debugging insights for non-SDK API violations.',
      }),
    ),
    invocationCount: Type.Optional(
      Type.Integer({
        description: 'The total number of times this API was observed to have been called.',
      }),
    ),
    list: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('WHITE'),
          Type.Literal('BLACK'),
          Type.Literal('GREY'),
          Type.Literal('GREY_MAX_O'),
          Type.Literal('GREY_MAX_P'),
          Type.Literal('GREY_MAX_Q'),
          Type.Literal('GREY_MAX_R'),
        ],
        { description: 'Which list this API appears on' },
      ),
    ),
  },
  {
    ref: 'NonSdkApi',
    description:
      'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
  },
)

export type NonSdkApi = Static<typeof NonSdkApiSchema>

export const NonSdkApiUsageViolationSchema = Type.Object(
  {
    apiSignatures: Type.Optional(
      Type.Array(Type.String(), { description: "Signatures of a subset of those hidden API's." }),
    ),
    uniqueApis: Type.Optional(
      Type.Integer({ description: "Total number of unique hidden API's accessed." }),
    ),
  },
  {
    ref: 'NonSdkApiUsageViolation',
    description: 'Additional details for a non-sdk API usage violation.',
  },
)

export type NonSdkApiUsageViolation = Static<typeof NonSdkApiUsageViolationSchema>

export const NonSdkApiUsageViolationReportSchema = Type.Object(
  {
    exampleApis: Type.Optional(
      Type.Array(NonSdkApiSchema, { description: 'Examples of the detected API usages.' }),
    ),
    minSdkVersion: Type.Optional(
      Type.Integer({ description: 'Minimum API level required for the application to run.' }),
    ),
    targetSdkVersion: Type.Optional(
      Type.Integer({
        description: 'Specifies the API Level on which the application is designed to run.',
      }),
    ),
    uniqueApis: Type.Optional(
      Type.Integer({ description: "Total number of unique Non-SDK API's accessed." }),
    ),
  },
  {
    ref: 'NonSdkApiUsageViolationReport',
    description: 'Contains a summary and examples of non-sdk API usage violations.',
  },
)

export type NonSdkApiUsageViolationReport = Static<typeof NonSdkApiUsageViolationReportSchema>

export const OverlappingUIElementsSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Resource names of the overlapping screen elements',
      }),
    ),
    screenId: Type.Optional(Type.String({ description: 'The screen id of the elements' })),
  },
  {
    ref: 'OverlappingUIElements',
    description:
      'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
  },
)

export type OverlappingUIElements = Static<typeof OverlappingUIElementsSchema>

export const PerfEnvironmentSchema = Type.Object(
  { cpuInfo: Type.Optional(CPUInfoSchema), memoryInfo: Type.Optional(MemoryInfoSchema) },
  { ref: 'PerfEnvironment', description: 'Encapsulates performance environment info' },
)

export type PerfEnvironment = Static<typeof PerfEnvironmentSchema>

export const PerfMetricsSummarySchema = Type.Object(
  {
    appStartTime: Type.Optional(AppStartTimeSchema),
    executionId: Type.Optional(
      Type.String({ description: 'A tool results execution ID. @OutputOnly' }),
    ),
    graphicsStats: Type.Optional(GraphicsStatsSchema),
    historyId: Type.Optional(
      Type.String({ description: 'A tool results history ID. @OutputOnly' }),
    ),
    perfEnvironment: Type.Optional(PerfEnvironmentSchema),
    perfMetrics: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('perfMetricTypeUnspecified'),
          Type.Literal('memory'),
          Type.Literal('cpu'),
          Type.Literal('network'),
          Type.Literal('graphics'),
        ]),
        { description: 'Set of resource collected' },
      ),
    ),
    projectId: Type.Optional(Type.String({ description: 'The cloud project @OutputOnly' })),
    stepId: Type.Optional(Type.String({ description: 'A tool results step ID. @OutputOnly' })),
  },
  {
    ref: 'PerfMetricsSummary',
    description: 'A summary of perf metrics collected and performance environment info',
  },
)

export type PerfMetricsSummary = Static<typeof PerfMetricsSummarySchema>

export const PerformedGoogleLoginSchema = Type.Object(
  {},
  { ref: 'PerformedGoogleLogin', description: 'A notification that Robo signed in with Google.' },
)

export type PerformedGoogleLogin = Static<typeof PerformedGoogleLoginSchema>

export const PerformedMonkeyActionsSchema = Type.Object(
  {
    totalActions: Type.Optional(
      Type.Integer({
        description: 'The total number of monkey actions performed during the crawl.',
      }),
    ),
  },
  {
    ref: 'PerformedMonkeyActions',
    description: 'A notification that Robo performed some monkey actions.',
  },
)

export type PerformedMonkeyActions = Static<typeof PerformedMonkeyActionsSchema>

export const ProjectSettingsSchema = Type.Object(
  {
    defaultBucket: Type.Optional(
      Type.String({
        description:
          'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
      }),
    ),
  },
  { ref: 'ProjectSettings', description: 'Per-project settings for the Tool Results service.' },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const PublishXunitXmlFilesRequestSchema = Type.Object(
  {
    xunitXmlFiles: Type.Optional(
      Type.Array(FileReferenceSchema, {
        description:
          'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
      }),
    ),
  },
  {
    ref: 'PublishXunitXmlFilesRequest',
    description: 'Request message for StepService.PublishXunitXmlFiles.',
  },
)

export type PublishXunitXmlFilesRequest = Static<typeof PublishXunitXmlFilesRequestSchema>

export const RoboScriptExecutionSchema = Type.Object(
  {
    successfulActions: Type.Optional(
      Type.Integer({ description: 'The number of Robo script actions executed successfully.' }),
    ),
    totalActions: Type.Optional(
      Type.Integer({ description: 'The total number of actions in the Robo script.' }),
    ),
  },
  { ref: 'RoboScriptExecution', description: 'Execution stats for a user-provided Robo script.' },
)

export type RoboScriptExecution = Static<typeof RoboScriptExecutionSchema>

export const StartActivityNotFoundSchema = Type.Object(
  { action: Type.Optional(Type.String()), uri: Type.Optional(Type.String()) },
  {
    ref: 'StartActivityNotFound',
    description: 'User provided intent failed to resolve to an activity.',
  },
)

export type StartActivityNotFound = Static<typeof StartActivityNotFoundSchema>

export const UIElementTooDeepSchema = Type.Object(
  {
    depth: Type.Optional(Type.Integer({ description: 'The depth of the screen element' })),
    screenId: Type.Optional(Type.String({ description: 'The screen id of the element' })),
    screenStateId: Type.Optional(
      Type.String({ description: 'The screen state id of the element' }),
    ),
  },
  {
    ref: 'UIElementTooDeep',
    description: 'A warning that the screen hierarchy is deeper than the recommended threshold.',
  },
)

export type UIElementTooDeep = Static<typeof UIElementTooDeepSchema>

export const UnspecifiedWarningSchema = Type.Object(
  {},
  { ref: 'UnspecifiedWarning', description: 'Default unspecified warning.' },
)

export type UnspecifiedWarning = Static<typeof UnspecifiedWarningSchema>

export const UnusedRoboDirectiveSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({ description: 'The name of the resource that was unused.' }),
    ),
  },
  { ref: 'UnusedRoboDirective', description: 'Additional details of an unused robodirective.' },
)

export type UnusedRoboDirective = Static<typeof UnusedRoboDirectiveSchema>

export const UsedRoboDirectiveSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({ description: 'The name of the resource that was used.' }),
    ),
  },
  { ref: 'UsedRoboDirective', description: 'Additional details of a used Robo directive.' },
)

export type UsedRoboDirective = Static<typeof UsedRoboDirectiveSchema>

export const UsedRoboIgnoreDirectiveSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({ description: 'The name of the resource that was ignored.' }),
    ),
  },
  {
    ref: 'UsedRoboIgnoreDirective',
    description:
      'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
  },
)

export type UsedRoboIgnoreDirective = Static<typeof UsedRoboIgnoreDirectiveSchema>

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
