import { t } from 'elysia'

export const StackTraceSchema = t.Object(
  { exception: t.Optional(t.String({ description: 'The stack trace message. Required' })) },
  { description: 'A stacktrace.' },
)

export const ANRSchema = t.Object(
  { stackTrace: t.Optional(StackTraceSchema) },
  { description: 'Additional details for an ANR crash.' },
)

export const AndroidAppInfoSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the app. Optional' })),
    packageName: t.Optional(t.String({ description: 'The package name of the app. Required.' })),
    versionCode: t.Optional(
      t.String({ description: 'The internal version code of the app. Optional.' }),
    ),
    versionName: t.Optional(t.String({ description: 'The version name of the app. Optional.' })),
  },
  { description: 'Android app information.' },
)

export const AndroidInstrumentationTestSchema = t.Object(
  {
    testPackageId: t.Optional(
      t.String({ description: 'The java package for the test to be executed. Required' }),
    ),
    testRunnerClass: t.Optional(
      t.String({ description: 'The InstrumentationTestRunner class. Required' }),
    ),
    testTargets: t.Optional(
      t.Array(t.String(), {
        description:
          'Each target must be fully qualified with the package name or class name, in one of these formats: - "package package_name" - "class package_name.class_name" - "class package_name.class_name#method_name" If empty, all targets in the module will be run.',
      }),
    ),
    useOrchestrator: t.Optional(
      t.Boolean({
        description:
          'The flag indicates whether Android Test Orchestrator will be used to run test or not.',
      }),
    ),
  },
  {
    description:
      'A test of an Android application that can control an Android component independently of its normal lifecycle. See for more information on types of Android tests.',
  },
)

export const AndroidRoboTestSchema = t.Object(
  {
    appInitialActivity: t.Optional(
      t.String({
        description: 'The initial activity that should be used to start the app. Optional',
      }),
    ),
    bootstrapPackageId: t.Optional(
      t.String({ description: 'The java package for the bootstrap. Optional' }),
    ),
    bootstrapRunnerClass: t.Optional(
      t.String({ description: 'The runner class for the bootstrap. Optional' }),
    ),
    maxDepth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The max depth of the traversal stack Robo can explore. Optional',
      }),
    ),
    maxSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max number of steps/actions Robo can execute. Default is no limit (0). Optional',
      }),
    ),
  },
  {
    description:
      'A test of an android application that explores the application on a virtual or physical Android device, finding culprits and crashes as it goes.',
  },
)

export const AndroidTestLoopSchema = t.Object(
  {},
  {
    description:
      'Test Loops are tests that can be launched by the app itself, determining when to run by listening for an intent.',
  },
)

export const DurationSchema = t.Object(
  {
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Signed fractions of a second at nanosecond resolution of the span of time. Durations less than one second are represented with a 0 `seconds` field and a positive or negative `nanos` field. For durations of one second or more, a non-zero value for the `nanos` field must be of the same sign as the `seconds` field. Must be from -999,999,999 to +999,999,999 inclusive.',
      }),
    ),
    seconds: t.Optional(
      t.String({
        description:
          'Signed seconds of the span of time. Must be from -315,576,000,000 to +315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years',
      }),
    ),
  },
  {
    description:
      ' A Duration represents a signed, fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". It is related to Timestamp in that the difference between two Timestamp values is a Duration and it can be added or subtracted from a Timestamp. Range is approximately +-10,000 years.',
  },
)

export const AndroidTestSchema = t.Object(
  {
    androidAppInfo: t.Optional(AndroidAppInfoSchema),
    androidInstrumentationTest: t.Optional(AndroidInstrumentationTestSchema),
    androidRoboTest: t.Optional(AndroidRoboTestSchema),
    androidTestLoop: t.Optional(AndroidTestLoopSchema),
    testTimeout: t.Optional(DurationSchema),
  },
  { description: 'An Android mobile test specification.' },
)

export const AnySchema = t.Object(
  {
    typeUrl: t.Optional(
      t.String({
        description:
          'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into the binary all types that they expect it to use in the context of Any. However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed. * An HTTP GET on the URL must yield a google.protobuf.Type value in binary format, or produce an error. * Applications are allowed to cache lookup results based on the URL, or have them precompiled into a binary to avoid any lookup. Therefore, binary compatibility needs to be preserved on changes to types. (Use versioned type names to manage breaking changes.) Note: this functionality is not currently available in the official protobuf release, and it is not used for type URLs beginning with type.googleapis.com. Schemes other than `http`, `https` (or the empty scheme) might be used with implementation specific semantics.',
      }),
    ),
    value: t.Optional(
      t.String({
        format: 'byte',
        description: 'Must be a valid serialized protocol buffer of the above specified type.',
      }),
    ),
  },
  {
    description:
      ' `Any` contains an arbitrary serialized protocol buffer message along with a URL that describes the type of the serialized message. Protobuf library provides support to pack/unpack Any values in the form of utility functions or additional generated methods of the Any type. Example 1: Pack and unpack a message in C++. Foo foo = ...; Any any; any.PackFrom(foo); ... if (any.UnpackTo(&foo)) { ... } Example 2: Pack and unpack a message in Java. Foo foo = ...; Any any = Any.pack(foo); ... if (any.is(Foo.class)) { foo = any.unpack(Foo.class); } Example 3: Pack and unpack a message in Python. foo = Foo(...) any = Any() any.Pack(foo) ... if any.Is(Foo.DESCRIPTOR): any.Unpack(foo) ... Example 4: Pack and unpack a message in Go foo := &pb.Foo{...} any, err := ptypes.MarshalAny(foo) ... foo := &pb.Foo{} if err := ptypes.UnmarshalAny(any, foo); err != nil { ... } The pack methods provided by protobuf library will by default use \'type.googleapis.com/full.type.name\' as the type URL and the unpack methods only use the fully qualified type name after the last \'/\' in the type URL, for example "foo.bar.com/x/y.z" will yield type name "y.z". # JSON The JSON representation of an `Any` value uses the regular representation of the deserialized, embedded message, with an additional field `@type` which contains the type URL. Example: package google.profile; message Person { string first_name = 1; string last_name = 2; } { "@type": "type.googleapis.com/google.profile.Person", "firstName": , "lastName": } If the embedded message type is well-known and has a custom JSON representation, that representation will be embedded adding a field `value` which holds the custom JSON in addition to the `@type` field. Example (for message google.protobuf.Duration): { "@type": "type.googleapis.com/google.protobuf.Duration", "value": "1.212s" }',
  },
)

export const AppStartTimeSchema = t.Object({
  fullyDrawnTime: t.Optional(DurationSchema),
  initialDisplayTime: t.Optional(DurationSchema),
})

export const AvailableDeepLinksSchema = t.Object(
  {},
  { description: 'A suggestion to use deep links for a Robo run.' },
)

export const BasicPerfSampleSeriesSchema = t.Object(
  {
    perfMetricType: t.Optional(
      t.UnionEnum(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics'], {
        default: undefined,
      }),
    ),
    perfUnit: t.Optional(
      t.UnionEnum(
        ['perfUnitUnspecified', 'kibibyte', 'percent', 'bytesPerSecond', 'framesPerSecond', 'byte'],
        { default: undefined },
      ),
    ),
    sampleSeriesLabel: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  { description: 'Encapsulates the metadata for basic sample series represented by a line chart' },
)

export const TimestampSchema = t.Object(
  {
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Non-negative fractions of a second at nanosecond resolution. Negative second values with fractions must still have non-negative nanos values that count forward in time. Must be from 0 to 999,999,999 inclusive.',
      }),
    ),
    seconds: t.Optional(
      t.String({
        description:
          'Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive.',
      }),
    ),
  },
  {
    description:
      'A Timestamp represents a point in time independent of any time zone or local calendar, encoded as a count of seconds and fractions of seconds at nanosecond resolution. The count is relative to an epoch at UTC midnight on January 1, 1970, in the proleptic Gregorian calendar which extends the Gregorian calendar backwards to year one. All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap second table is needed for interpretation, using a [24-hour linear smear](https://developers.google.com/time/smear). The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By restricting to that range, we ensure that we can convert to and from [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.',
  },
)

export const PerfSampleSchema = t.Object(
  {
    sampleTime: t.Optional(TimestampSchema),
    value: t.Optional(t.Number({ format: 'double', description: 'Value observed' })),
  },
  { description: 'Resource representing a single performance measure or data point' },
)

export const BatchCreatePerfSamplesRequestSchema = t.Object(
  {
    perfSamples: t.Optional(
      t.Array(PerfSampleSchema, {
        description: 'The set of PerfSamples to create should not include existing timestamps',
      }),
    ),
  },
  {
    description:
      'The request must provide up to a maximum of 5000 samples to be created; a larger sample size will cause an INVALID_ARGUMENT error',
  },
)

export const BatchCreatePerfSamplesResponseSchema = t.Object({
  perfSamples: t.Optional(t.Array(PerfSampleSchema)),
})

export const BlankScreenSchema = t.Object(
  { screenId: t.Optional(t.String({ description: 'The screen id of the element' })) },
  {
    description:
      'A warning that Robo encountered a screen that was mostly blank; this may indicate a problem with the app.',
  },
)

export const CPUInfoSchema = t.Object({
  cpuProcessor: t.Optional(
    t.String({
      description: "description of the device processor ie '1.8 GHz hexa core 64-bit ARMv8-A'",
    }),
  ),
  cpuSpeedInGhz: t.Optional(
    t.Number({ format: 'float', description: 'the CPU clock speed in GHz' }),
  ),
  numberOfCores: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'the number of CPU cores',
    }),
  ),
})

export const CrashDialogErrorSchema = t.Object(
  {
    crashPackage: t.Optional(
      t.String({ description: 'The name of the package that caused the dialog.' }),
    ),
  },
  { description: 'Crash dialog was detected during the test execution' },
)

export const DetectedAppSplashScreenSchema = t.Object(
  {},
  {
    description:
      'A notification that Robo detected a splash screen provided by app (vs. Android OS splash screen).',
  },
)

export const DeviceOutOfMemorySchema = t.Object(
  {},
  { description: 'A warning that device ran out of memory' },
)

export const EncounteredLoginScreenSchema = t.Object(
  {
    distinctScreens: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of encountered distinct login screens.',
      }),
    ),
    screenIds: t.Optional(t.Array(t.String(), { description: 'Subset of login screens.' })),
  },
  { description: 'Additional details about encountered login screens.' },
)

export const EncounteredNonAndroidUiWidgetScreenSchema = t.Object(
  {
    distinctScreens: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of encountered distinct screens with non Android UI widgets.',
      }),
    ),
    screenIds: t.Optional(
      t.Array(t.String(), {
        description: 'Subset of screens which contain non Android UI widgets.',
      }),
    ),
  },
  {
    description:
      'Additional details about encountered screens with elements that are not Android UI widgets.',
  },
)

export const EnvironmentDimensionValueEntrySchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const FailureDetailSchema = t.Object(
  {
    crashed: t.Optional(
      t.Boolean({
        description: 'If the failure was severe because the system (app) under test crashed.',
      }),
    ),
    deviceOutOfMemory: t.Optional(
      t.Boolean({
        description: 'If the device ran out of memory during a test, causing the test to crash.',
      }),
    ),
    failedRoboscript: t.Optional(
      t.Boolean({
        description:
          'If the Roboscript failed to complete successfully, e.g., because a Roboscript action or assertion failed or a Roboscript action could not be matched during the entire crawl.',
      }),
    ),
    notInstalled: t.Optional(
      t.Boolean({
        description:
          'If an app is not installed and thus no test can be run with the app. This might be caused by trying to run a test on an unsupported platform.',
      }),
    ),
    otherNativeCrash: t.Optional(
      t.Boolean({ description: 'If a native process (including any other than the app) crashed.' }),
    ),
    timedOut: t.Optional(
      t.Boolean({ description: 'If the test overran some time limit, and that is why it failed.' }),
    ),
    unableToCrawl: t.Optional(
      t.Boolean({
        description:
          'If the robo was unable to crawl the app; perhaps because the app did not start.',
      }),
    ),
  },
  { description: 'Details for an outcome with a FAILURE outcome summary.' },
)

export const InconclusiveDetailSchema = t.Object(
  {
    abortedByUser: t.Optional(
      t.Boolean({
        description:
          'If the end user aborted the test execution before a pass or fail could be determined. For example, the user pressed ctrl-c which sent a kill signal to the test runner while the test was running.',
      }),
    ),
    hasErrorLogs: t.Optional(
      t.Boolean({
        description:
          'If results are being provided to the user in certain cases of infrastructure failures',
      }),
    ),
    infrastructureFailure: t.Optional(
      t.Boolean({
        description:
          'If the test runner could not determine success or failure because the test depends on a component other than the system under test which failed. For example, a mobile test requires provisioning a device where the test executes, and that provisioning can fail.',
      }),
    ),
  },
  { description: 'Details for an outcome with an INCONCLUSIVE outcome summary.' },
)

export const SkippedDetailSchema = t.Object(
  {
    incompatibleAppVersion: t.Optional(
      t.Boolean({ description: "If the App doesn't support the specific API level." }),
    ),
    incompatibleArchitecture: t.Optional(
      t.Boolean({
        description: "If the App doesn't run on the specific architecture, for example, x86.",
      }),
    ),
    incompatibleDevice: t.Optional(
      t.Boolean({
        description: "If the requested OS version doesn't run on the specific device model.",
      }),
    ),
  },
  { description: 'Details for an outcome with a SKIPPED outcome summary.' },
)

export const SuccessDetailSchema = t.Object(
  {
    otherNativeCrash: t.Optional(
      t.Boolean({ description: 'If a native process other than the app crashed.' }),
    ),
  },
  { description: 'Details for an outcome with a SUCCESS outcome summary. LINT.IfChange' },
)

export const OutcomeSchema = t.Object(
  {
    failureDetail: t.Optional(FailureDetailSchema),
    inconclusiveDetail: t.Optional(InconclusiveDetailSchema),
    skippedDetail: t.Optional(SkippedDetailSchema),
    successDetail: t.Optional(SuccessDetailSchema),
    summary: t.Optional(
      t.UnionEnum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'], {
        description: 'The simplest way to interpret a result. Required',
        default: undefined,
      }),
    ),
  },
  { description: 'Interprets a result so that humans and machines can act on it.' },
)

export const FileReferenceSchema = t.Object(
  {
    fileUri: t.Optional(
      t.String({
        description:
          'The URI of a file stored in Google Cloud Storage. For example: http://storage.googleapis.com/mybucket/path/to/test.xml or in gsutil format: gs://mybucket/path/to/test.xml with version-specific info, gs://mybucket/path/to/test.xml#1360383693690000 An INVALID_ARGUMENT error will be returned if the URI format is not supported. - In response: always set - In create/update request: always set',
      }),
    ),
  },
  { description: 'A reference to a file.' },
)

export const TestSuiteOverviewSchema = t.Object(
  {
    elapsedTime: t.Optional(DurationSchema),
    errorCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of test cases in error, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    failureCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of failed test cases, typically set by the service by parsing the xml_source. May also be set by the user. - In create/response: always set - In update request: never',
      }),
    ),
    flakyCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of flaky test cases, set by the service by rolling up flaky test attempts. Present only for rollup test suite overview at environment level. A step cannot have flaky test cases.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the test suite. - In create/response: always set - In update request: never',
      }),
    ),
    skippedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of test cases not run, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of test cases, typically set by the service by parsing the xml_source. - In create/response: always set - In update request: never',
      }),
    ),
    xmlSource: t.Optional(FileReferenceSchema),
  },
  {
    description:
      'A summary of a test suite result either parsed from XML or uploaded directly by a user. Note: the API related comments are for StepService only. This message is also being used in ExecutionService in a read only mode for the corresponding step.',
  },
)

export const MergedResultSchema = t.Object(
  {
    outcome: t.Optional(OutcomeSchema),
    state: t.Optional(
      t.UnionEnum(['unknownState', 'pending', 'inProgress', 'complete'], {
        description: 'State of the resource',
        default: undefined,
      }),
    ),
    testSuiteOverviews: t.Optional(
      t.Array(TestSuiteOverviewSchema, {
        description:
          'The combined and rolled-up result of each test suite that was run as part of this environment. Combining: When the test cases from a suite are run in different steps (sharding), the results are added back together in one overview. (e.g., if shard1 has 2 failures and shard2 has 1 failure than the overview failure_count = 3). Rollup: When test cases from the same suite are run multiple times (flaky), the results are combined (e.g., if testcase1.run1 fails, testcase1.run2 passes, and both testcase2.run1 and testcase2.run2 fail then the overview flaky_count = 1 and failure_count = 1).',
      }),
    ),
  },
  {
    description:
      'Merged test result for environment. If the environment has only one step (no reruns or shards), then the merged result is the same as the step result. If the environment has multiple shards and/or reruns, then the results of shards and reruns that belong to the same environment are merged into one environment result.',
  },
)

export const ResultsStorageSchema = t.Object(
  {
    resultsStoragePath: t.Optional(FileReferenceSchema),
    xunitXmlFile: t.Optional(FileReferenceSchema),
  },
  { description: 'The storage for test results.' },
)

export const StepSummarySchema = t.Object(
  {},
  { description: 'Lightweight summary of a step within this execution.' },
)

export const ShardSummarySchema = t.Object(
  {
    runs: t.Optional(
      t.Array(StepSummarySchema, {
        description:
          'Summaries of the steps belonging to the shard. With flaky_test_attempts enabled from TestExecutionService, more than one run (Step) can present. And the runs will be sorted by multistep_number.',
      }),
    ),
    shardResult: t.Optional(MergedResultSchema),
  },
  { description: 'Result summary for a shard in an environment.' },
)

export const EnvironmentSchema = t.Object(
  {
    completionTime: t.Optional(TimestampSchema),
    creationTime: t.Optional(TimestampSchema),
    dimensionValue: t.Optional(
      t.Array(EnvironmentDimensionValueEntrySchema, {
        description:
          'Dimension values describing the environment. Dimension values always consist of "Model", "Version", "Locale", and "Orientation". - In response: always set - In create request: always set - In update request: never set',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Nexus 5, API 27.',
      }),
    ),
    environmentId: t.Optional(t.String({ description: 'Output only. An Environment id.' })),
    environmentResult: t.Optional(MergedResultSchema),
    executionId: t.Optional(t.String({ description: 'Output only. An Execution id.' })),
    historyId: t.Optional(t.String({ description: 'Output only. A History id.' })),
    projectId: t.Optional(t.String({ description: 'Output only. A Project id.' })),
    resultsStorage: t.Optional(ResultsStorageSchema),
    shardSummaries: t.Optional(
      t.Array(ShardSummarySchema, {
        description:
          'Output only. Summaries of shards. Only one shard will present unless sharding feature is enabled in TestExecutionService.',
      }),
    ),
  },
  {
    description:
      'An Environment represents the set of test runs (Steps) from the parent Execution that are configured with the same set of dimensions (Model, Version, Locale, and Orientation). Multiple such runs occur particularly because of features like sharding (splitting up a test suite to run in parallel across devices) and reruns (running a test multiple times to check for different outcomes).',
  },
)

export const MatrixDimensionDefinitionSchema = t.Object(
  {},
  { description: 'One dimension of the matrix of different runs of a step.' },
)

export const IosAppInfoSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the app. Required' })) },
  { description: 'iOS app information' },
)

export const IosRoboTestSchema = t.Object(
  {},
  { description: 'A Robo test for an iOS application.' },
)

export const IosTestLoopSchema = t.Object(
  { bundleId: t.Optional(t.String({ description: 'Bundle ID of the app.' })) },
  { description: 'A game loop test of an iOS application.' },
)

export const IosXcTestSchema = t.Object(
  {
    bundleId: t.Optional(t.String({ description: 'Bundle ID of the app.' })),
    xcodeVersion: t.Optional(
      t.String({ description: 'Xcode version that the test was run with.' }),
    ),
  },
  { description: 'A test of an iOS application that uses the XCTest framework.' },
)

export const IosTestSchema = t.Object(
  {
    iosAppInfo: t.Optional(IosAppInfoSchema),
    iosRoboTest: t.Optional(IosRoboTestSchema),
    iosTestLoop: t.Optional(IosTestLoopSchema),
    iosXcTest: t.Optional(IosXcTestSchema),
    testTimeout: t.Optional(DurationSchema),
  },
  { description: 'A iOS mobile test specification' },
)

export const SpecificationSchema = t.Object(
  { androidTest: t.Optional(AndroidTestSchema), iosTest: t.Optional(IosTestSchema) },
  { description: 'The details about how to run the execution.' },
)

export const ExecutionSchema = t.Object(
  {
    completionTime: t.Optional(TimestampSchema),
    creationTime: t.Optional(TimestampSchema),
    dimensionDefinitions: t.Optional(
      t.Array(MatrixDimensionDefinitionSchema, {
        description:
          'The dimensions along which different steps in this execution may vary. This must remain fixed over the life of the execution. Returns INVALID_ARGUMENT if this field is set in an update request. Returns INVALID_ARGUMENT if the same name occurs in more than one dimension_definition. Returns INVALID_ARGUMENT if the size of the list is over 100. - In response: present if set by create - In create request: optional - In update request: never set',
      }),
    ),
    executionId: t.Optional(
      t.String({
        description:
          'A unique identifier within a History for this Execution. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create/update request: never set',
      }),
    ),
    outcome: t.Optional(OutcomeSchema),
    specification: t.Optional(SpecificationSchema),
    state: t.Optional(
      t.UnionEnum(['unknownState', 'pending', 'inProgress', 'complete'], {
        description:
          'The initial state is IN_PROGRESS. The only legal state transitions is from IN_PROGRESS to COMPLETE. A PRECONDITION_FAILED will be returned if an invalid transition is requested. The state can only be set to COMPLETE once. A FAILED_PRECONDITION will be returned if the state is set to COMPLETE multiple times. If the state is set to COMPLETE, all the in-progress steps within the execution will be set as COMPLETE. If the outcome of the step is not set, the outcome will be set to INCONCLUSIVE. - In response always set - In create/update request: optional',
        default: undefined,
      }),
    ),
    testExecutionMatrixId: t.Optional(
      t.String({
        description:
          'TestExecution Matrix ID that the TestExecutionService uses. - In response: present if set by create - In create: optional - In update: never set',
      }),
    ),
  },
  {
    description:
      'An Execution represents a collection of Steps. For instance, it could represent: - a mobile test executed across a range of device configurations - a jenkins job with a build step followed by a test step The maximum size of an execution message is 1 MiB. An Execution can be updated until its state is set to COMPLETE at which point it becomes immutable. Next tag: 17',
  },
)

export const FailedToInstallSchema = t.Object({}, { description: 'Failed to install the APK.' })

export const FatalExceptionSchema = t.Object(
  { stackTrace: t.Optional(StackTraceSchema) },
  { description: 'Additional details for a fatal exception.' },
)

export const GraphicsStatsBucketSchema = t.Object({
  frameCount: t.Optional(t.String({ description: 'Number of frames in the bucket.' })),
  renderMillis: t.Optional(
    t.String({ description: 'Lower bound of render time in milliseconds.' }),
  ),
})

export const GraphicsStatsSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(GraphicsStatsBucketSchema, {
        description:
          'Histogram of frame render times. There should be 154 buckets ranging from [5ms, 6ms) to [4950ms, infinity)',
      }),
    ),
    highInputLatencyCount: t.Optional(
      t.String({ description: 'Total "high input latency" events.' }),
    ),
    jankyFrames: t.Optional(
      t.String({ description: 'Total frames with slow render time. Should be <= total_frames.' }),
    ),
    missedVsyncCount: t.Optional(t.String({ description: 'Total "missed vsync" events.' })),
    p50Millis: t.Optional(
      t.String({ description: '50th percentile frame render time in milliseconds.' }),
    ),
    p90Millis: t.Optional(
      t.String({ description: '90th percentile frame render time in milliseconds.' }),
    ),
    p95Millis: t.Optional(
      t.String({ description: '95th percentile frame render time in milliseconds.' }),
    ),
    p99Millis: t.Optional(
      t.String({ description: '99th percentile frame render time in milliseconds.' }),
    ),
    slowBitmapUploadCount: t.Optional(
      t.String({ description: 'Total "slow bitmap upload" events.' }),
    ),
    slowDrawCount: t.Optional(t.String({ description: 'Total "slow draw" events.' })),
    slowUiThreadCount: t.Optional(t.String({ description: 'Total "slow UI thread" events.' })),
    totalFrames: t.Optional(t.String({ description: 'Total frames rendered by package.' })),
  },
  {
    description:
      "Graphics statistics for the App. The information is collected from 'adb shell dumpsys graphicsstats'. For more info see: https://developer.android.com/training/testing/performance.html Statistics will only be present for API 23+.",
  },
)

export const HistorySchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'A short human-readable (plain text) name to display in the UI. Maximum of 100 characters. - In response: present if set during create. - In create request: optional',
      }),
    ),
    historyId: t.Optional(
      t.String({
        description:
          'A unique identifier within a project for this History. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response always set - In create request: never set',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A name to uniquely identify a history within a project. Maximum of 200 characters. - In response always set - In create request: always set',
      }),
    ),
    testPlatform: t.Optional(
      t.UnionEnum(['unknownPlatform', 'android', 'ios'], {
        description:
          'The platform of the test history. - In response: always set. Returns the platform of the last execution if unknown.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A History represents a sorted list of Executions ordered by the start_timestamp_millis field (descending). It can be used to group all the Executions of a continuous build. Note that the ordering only operates on one-dimension. If a repository has multiple branches, it means that multiple histories will need to be used in order to order Executions per branch.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const TestCaseReferenceSchema = t.Object(
  {
    className: t.Optional(t.String({ description: 'The name of the class.' })),
    name: t.Optional(t.String({ description: 'The name of the test case. Required.' })),
    testSuiteName: t.Optional(
      t.String({ description: 'The name of the test suite to which this test case belongs.' }),
    ),
  },
  {
    description:
      'A reference to a test case. Test case references are canonically ordered lexicographically by these three factors: * First, by test_suite_name. * Second, by class_name. * Third, by name.',
  },
)

export const ToolOutputReferenceSchema = t.Object(
  {
    creationTime: t.Optional(TimestampSchema),
    output: t.Optional(FileReferenceSchema),
    testCase: t.Optional(TestCaseReferenceSchema),
  },
  { description: 'A reference to a ToolExecution output file.' },
)

export const ThumbnailSchema = t.Object(
  {
    contentType: t.Optional(
      t.String({ description: 'The thumbnail\'s content type, i.e. "image/png". Always set.' }),
    ),
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The thumbnail file itself. That is, the bytes here are precisely the bytes that make up the thumbnail file; they can be served as an image as-is (with the appropriate content type.) Always set.',
      }),
    ),
    heightPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the thumbnail, in pixels. Always set.',
      }),
    ),
    widthPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the thumbnail, in pixels. Always set.',
      }),
    ),
  },
  { description: 'A single thumbnail, with its size and format.' },
)

export const ImageSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    sourceImage: t.Optional(ToolOutputReferenceSchema),
    stepId: t.Optional(
      t.String({ description: 'The step to which the image is attached. Always set.' }),
    ),
    thumbnail: t.Optional(ThumbnailSchema),
  },
  { description: 'An image, with a link to the main image and a thumbnail.' },
)

export const InAppPurchasesFoundSchema = t.Object(
  {
    inAppPurchasesFlowsExplored: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of in-app purchases flows explored: how many times the robo tries to buy a SKU.',
      }),
    ),
    inAppPurchasesFlowsStarted: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of in-app purchases flows started.',
      }),
    ),
  },
  { description: 'Additional details of in-app purchases encountered during the crawl.' },
)

export const IndividualOutcomeSchema = t.Object(
  {
    multistepNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      }),
    ),
    outcomeSummary: t.Optional(
      t.UnionEnum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'], {
        default: undefined,
      }),
    ),
    runDuration: t.Optional(DurationSchema),
    stepId: t.Optional(t.String()),
  },
  {
    description:
      'Step Id and outcome of each individual step that was run as a group with other steps with the same configuration.',
  },
)

export const InsufficientCoverageSchema = t.Object(
  {},
  { description: 'A warning that Robo did not crawl potentially important parts of the app.' },
)

export const IosAppCrashedSchema = t.Object(
  { stackTrace: t.Optional(StackTraceSchema) },
  { description: 'Additional details for an iOS app crash.' },
)

export const LauncherActivityNotFoundSchema = t.Object(
  {},
  { description: 'Failed to find the launcher activity of an app.' },
)

export const ListEnvironmentsResponseSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(EnvironmentSchema, { description: 'Environments. Always set.' }),
    ),
    executionId: t.Optional(t.String({ description: 'A Execution id Always set.' })),
    historyId: t.Optional(t.String({ description: 'A History id. Always set.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more Environments to fetch.',
      }),
    ),
    projectId: t.Optional(t.String({ description: 'A Project id. Always set.' })),
  },
  { description: 'Response message for EnvironmentService.ListEnvironments.' },
)

export const ListExecutionsResponseSchema = t.Object({
  executions: t.Optional(t.Array(ExecutionSchema, { description: 'Executions. Always set.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A continuation token to resume the query at the next item. Will only be set if there are more Executions to fetch.',
    }),
  ),
})

export const ListHistoriesResponseSchema = t.Object(
  {
    histories: t.Optional(t.Array(HistorySchema, { description: 'Histories.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to resume the query at the next item. Will only be set if there are more histories to fetch. Tokens are valid for up to one hour from the time of the first list request. For instance, if you make a list request at 1PM and use the token from this first request 10 minutes later, the token from this second response will only be valid for 50 minutes.',
      }),
    ),
  },
  { description: 'Response message for HistoryService.List' },
)

export const PerfSampleSeriesSchema = t.Object(
  {
    basicPerfSampleSeries: t.Optional(BasicPerfSampleSeriesSchema),
    executionId: t.Optional(t.String({ description: 'A tool results execution ID. @OutputOnly' })),
    historyId: t.Optional(t.String({ description: 'A tool results history ID. @OutputOnly' })),
    projectId: t.Optional(t.String({ description: 'The cloud project @OutputOnly' })),
    sampleSeriesId: t.Optional(t.String({ description: 'A sample series id @OutputOnly' })),
    stepId: t.Optional(t.String({ description: 'A tool results step ID. @OutputOnly' })),
  },
  { description: 'Resource representing a collection of performance samples (or data points)' },
)

export const ListPerfSampleSeriesResponseSchema = t.Object({
  perfSampleSeries: t.Optional(
    t.Array(PerfSampleSeriesSchema, { description: 'The resulting PerfSampleSeries sorted by id' }),
  ),
})

export const ListPerfSamplesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Optional, returned if result size exceeds the page size specified in the request (or the default page size, 500, if unspecified). It indicates the last sample timestamp to be used as page_token in subsequent request',
    }),
  ),
  perfSamples: t.Optional(t.Array(PerfSampleSchema)),
})

export const ScreenSchema = t.Object({
  fileReference: t.Optional(t.String({ description: 'File reference of the png file. Required.' })),
  locale: t.Optional(
    t.String({ description: 'Locale of the device that the screenshot was taken on. Required.' }),
  ),
  model: t.Optional(
    t.String({ description: 'Model of the device that the screenshot was taken on. Required.' }),
  ),
  version: t.Optional(
    t.String({
      description: 'OS version of the device that the screenshot was taken on. Required.',
    }),
  ),
})

export const ScreenshotClusterSchema = t.Object({
  activity: t.Optional(
    t.String({
      description: 'A string that describes the activity of every screen in the cluster.',
    }),
  ),
  clusterId: t.Optional(
    t.String({ description: 'A unique identifier for the cluster. @OutputOnly' }),
  ),
  keyScreen: t.Optional(ScreenSchema),
  screens: t.Optional(t.Array(ScreenSchema, { description: 'Full list of screens.' })),
})

export const ListScreenshotClustersResponseSchema = t.Object({
  clusters: t.Optional(
    t.Array(ScreenshotClusterSchema, {
      description: 'The set of clusters associated with an execution Always set',
    }),
  ),
})

export const SafeHtmlProtoSchema = t.Object(
  {
    privateDoNotAccessOrElseSafeHtmlWrappedValue: t.Optional(
      t.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    description:
      "IMPORTANT: It is unsafe to accept this message from an untrusted source, since it's trivial for an attacker to forge serialized messages that don't fulfill the type's safety contract -- for example, it could contain attacker controlled script. A system which receives a SafeHtmlProto implicitly trusts the producer of the SafeHtmlProto. So, it's generally safe to return this message in RPC responses, but generally unsafe to accept it in RPC requests.",
  },
)

export const RegionProtoSchema = t.Object(
  {
    heightPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height, in pixels. Always set.',
      }),
    ),
    leftPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The left side of the rectangle, in pixels. Always set.',
      }),
    ),
    topPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The top of the rectangle, in pixels. Always set.',
      }),
    ),
    widthPx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width, in pixels. Always set.',
      }),
    ),
  },
  { description: 'A rectangular region.' },
)

export const SuggestionProtoSchema = t.Object({
  helpUrl: t.Optional(
    t.String({
      description:
        'Reference to a help center article concerning this type of suggestion. Always set.',
    }),
  ),
  longMessage: t.Optional(SafeHtmlProtoSchema),
  priority: t.Optional(
    t.UnionEnum(['unknownPriority', 'error', 'warning', 'info'], {
      description: 'Relative importance of a suggestion. Always set.',
      default: undefined,
    }),
  ),
  pseudoResourceId: t.Optional(
    t.String({
      description:
        'A somewhat human readable identifier of the source view, if it does not have a resource_name. This is a path within the accessibility hierarchy, an element with resource name; similar to an XPath.',
    }),
  ),
  region: t.Optional(RegionProtoSchema),
  resourceName: t.Optional(
    t.String({
      description: 'Reference to a view element, identified by its resource name, if it has one.',
    }),
  ),
  screenId: t.Optional(
    t.String({
      description:
        'ID of the screen for the suggestion. It is used for getting the corresponding screenshot path. For example, screen_id "1" corresponds to "1.png" file in GCS. Always set.',
    }),
  ),
  secondaryPriority: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Relative importance of a suggestion as compared with other suggestions that have the same priority and category. This is a meaningless value that can be used to order suggestions that are in the same category and have the same priority. The larger values have higher priority (i.e., are more important). Optional.',
    }),
  ),
  shortMessage: t.Optional(SafeHtmlProtoSchema),
  title: t.Optional(
    t.String({
      description:
        "General title for the suggestion, in the user's language, without markup. Always set.",
    }),
  ),
})

export const SuggestionClusterProtoSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(
        ['unknownCategory', 'contentLabeling', 'touchTargetSize', 'lowContrast', 'implementation'],
        {
          description: 'Category in which these types of suggestions should appear. Always set.',
          default: undefined,
        },
      ),
    ),
    suggestions: t.Optional(
      t.Array(SuggestionProtoSchema, {
        description:
          'A sequence of suggestions. All of the suggestions within a cluster must have the same SuggestionPriority and belong to the same SuggestionCategory. Suggestions with the same screenshot URL should be adjacent.',
      }),
    ),
  },
  {
    description:
      "A set of similar suggestions that we suspect are closely related. This proto and most of the nested protos are branched from foxandcrown.prelaunchreport.service.SuggestionClusterProto, replacing PLR's dependencies with FTL's.",
  },
)

export const ListStepAccessibilityClustersResponseSchema = t.Object(
  {
    clusters: t.Optional(
      t.Array(SuggestionClusterProtoSchema, {
        description:
          'A sequence of accessibility suggestions, grouped into clusters. Within the sequence, clusters that belong to the same SuggestionCategory should be adjacent. Within each category, clusters should be ordered by their SuggestionPriority (ERRORs first). The categories should be ordered by their highest priority cluster.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A full resource name of the step. For example, projects/my-project/histories/bh.1234567890abcdef/executions/ 1234567890123456789/steps/bs.1234567890abcdef Always presents.',
      }),
    ),
  },
  { description: 'Response message for AccessibilityService.ListStepAccessibilityClusters.' },
)

export const ListStepThumbnailsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more thumbnails to read, by calling list again with this value in the page_token field.',
      }),
    ),
    thumbnails: t.Optional(
      t.Array(ImageSchema, {
        description:
          'A list of image data. Images are returned in a deterministic order; they are ordered by these factors, in order of importance: * First, by their associated test case. Images without a test case are considered greater than images with one. * Second, by their creation time. Images without a creation time are greater than images with one. * Third, by the order in which they were added to the step (by calls to CreateStep or UpdateStep).',
      }),
    ),
  },
  { description: 'A response containing the thumbnails in a step.' },
)

export const StepDimensionValueEntrySchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const StepLabelsEntrySchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const PrimaryStepSchema = t.Object(
  {
    individualOutcome: t.Optional(
      t.Array(IndividualOutcomeSchema, {
        description: 'Step Id and outcome of each individual step.',
      }),
    ),
    rollUp: t.Optional(
      t.UnionEnum(['unset', 'success', 'failure', 'inconclusive', 'skipped', 'flaky'], {
        description:
          'Rollup test status of multiple steps that were run with the same configuration as a group.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Stores rollup test status of multiple steps that were run as a group and outcome of each individual step.',
  },
)

export const MultiStepSchema = t.Object(
  {
    multistepNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Unique int given to each step. Ranges from 0(inclusive) to total number of steps(exclusive). The primary step is 0.',
      }),
    ),
    primaryStep: t.Optional(PrimaryStepSchema),
    primaryStepId: t.Optional(
      t.String({
        description: 'Step Id of the primary (original) step, which might be this step.',
      }),
    ),
  },
  { description: 'Details when multiple steps are run with the same configuration as a group.' },
)

export const TestIssueSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['unspecifiedCategory', 'common', 'robo'], {
        description: 'Category of issue. Required.',
        default: undefined,
      }),
    ),
    errorMessage: t.Optional(
      t.String({ description: 'A brief human-readable message describing the issue. Required.' }),
    ),
    severity: t.Optional(
      t.UnionEnum(['unspecifiedSeverity', 'info', 'suggestion', 'warning', 'severe'], {
        description: 'Severity of issue. Required.',
        default: undefined,
      }),
    ),
    stackTrace: t.Optional(StackTraceSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of issue. Required.', default: undefined },
      ),
    ),
    warning: t.Optional(AnySchema),
  },
  { description: 'An issue detected occurring during a test execution.' },
)

export const TestTimingSchema = t.Object(
  { testProcessDuration: t.Optional(DurationSchema) },
  { description: 'Testing timing break down to know phases.' },
)

export const ToolExitCodeSchema = t.Object(
  {
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Tool execution exit code. A value of 0 means that the execution was successful. - In response: always set - In create/update request: always set',
      }),
    ),
  },
  { description: 'Exit code from a tool execution.' },
)

export const ToolExecutionSchema = t.Object(
  {
    commandLineArguments: t.Optional(
      t.Array(t.String(), {
        description:
          'The full tokenized command line including the program name (equivalent to argv in a C program). - In response: present if set by create request - In create request: optional - In update request: never set',
      }),
    ),
    exitCode: t.Optional(ToolExitCodeSchema),
    toolLogs: t.Optional(
      t.Array(FileReferenceSchema, {
        description:
          'References to any plain text logs output the tool execution. This field can be set before the tool has exited in order to be able to have access to a live view of the logs while the tool is running. The maximum allowed number of tool logs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      }),
    ),
    toolOutputs: t.Optional(
      t.Array(ToolOutputReferenceSchema, {
        description:
          'References to opaque files of any format output by the tool execution. The maximum allowed number of tool outputs per step is 1000. - In response: present if set by create/update request - In create request: optional - In update request: optional, any value provided will be appended to the existing list',
      }),
    ),
  },
  {
    description:
      'An execution of an arbitrary tool. It could be a test runner or a tool copying artifacts or deploying code.',
  },
)

export const TestExecutionStepSchema = t.Object(
  {
    testIssues: t.Optional(
      t.Array(TestIssueSchema, {
        description:
          'Issues observed during the test execution. For example, if the mobile app under test crashed during the test, the error message and the stack trace content can be recorded here to assist debugging. - In response: present if set by create or update - In create/update request: optional',
      }),
    ),
    testSuiteOverviews: t.Optional(
      t.Array(TestSuiteOverviewSchema, {
        description:
          'List of test suite overview contents. This could be parsed from xUnit XML log by server, or uploaded directly by user. This references should only be called when test suites are fully parsed or uploaded. The maximum allowed number of test suite overviews per step is 1000. - In response: always set - In create request: optional - In update request: never (use publishXunitXmlFiles custom method instead)',
      }),
    ),
    testTiming: t.Optional(TestTimingSchema),
    toolExecution: t.Optional(ToolExecutionSchema),
  },
  {
    description:
      "A step that represents running tests. It accepts ant-junit xml files which will be parsed into structured test results by the service. Xml file paths are updated in order to append more files, however they can't be deleted. Users can also add test results manually by using the test_result field.",
  },
)

export const ToolExecutionStepSchema = t.Object(
  { toolExecution: t.Optional(ToolExecutionSchema) },
  {
    description:
      'Generic tool step to be used for binaries we do not explicitly support. For example: running cp to copy artifacts from one location to another.',
  },
)

export const StepSchema = t.Object(
  {
    completionTime: t.Optional(TimestampSchema),
    creationTime: t.Optional(TimestampSchema),
    description: t.Optional(
      t.String({
        description:
          'A description of this tool For example: mvn clean package -D skipTests=true - In response: present if set by create/update request - In create/update request: optional',
      }),
    ),
    deviceUsageDuration: t.Optional(DurationSchema),
    dimensionValue: t.Optional(
      t.Array(StepDimensionValueEntrySchema, {
        description:
          "If the execution containing this step has any dimension_definition set, then this field allows the child to specify the values of the dimensions. The keys must exactly match the dimension_definition of the execution. For example, if the execution has `dimension_definition = ['attempt', 'device']` then a step must define values for those dimensions, eg. `dimension_value = ['attempt': '1', 'device': 'Nexus 6']` If a step does not participate in one dimension of the matrix, the value for that dimension should be empty string. For example, if one of the tests is executed by a runner which does not support retries, the step could have `dimension_value = ['attempt': '', 'device': 'Nexus 6']` If the step does not participate in any dimensions of the matrix, it may leave dimension_value unset. A PRECONDITION_FAILED will be returned if any of the keys do not exist in the dimension_definition of the execution. A PRECONDITION_FAILED will be returned if another step in this execution already has the same name and dimension_value, but differs on other data fields, for example, step field is different. A PRECONDITION_FAILED will be returned if dimension_value is set, and there is a dimension_definition in the execution which is not specified as one of the keys. - In response: present if set by create - In create request: optional - In update request: never set",
      }),
    ),
    hasImages: t.Optional(
      t.Boolean({
        description:
          'Whether any of the outputs of this step are images whose thumbnails can be fetched with ListThumbnails. - In response: always set - In create/update request: never set',
      }),
    ),
    labels: t.Optional(
      t.Array(StepLabelsEntrySchema, {
        description:
          "Arbitrary user-supplied key/value pairs that are associated with the step. Users are responsible for managing the key namespace such that keys don't accidentally collide. An INVALID_ARGUMENT will be returned if the number of labels exceeds 100 or if the length of any of the keys or values exceeds 100 characters. - In response: always set - In create request: optional - In update request: optional; any new key/value pair will be added to the map, and any new value for an existing key will update that key's value",
      }),
    ),
    multiStep: t.Optional(MultiStepSchema),
    name: t.Optional(
      t.String({
        description:
          'A short human-readable name to display in the UI. Maximum of 100 characters. For example: Clean build A PRECONDITION_FAILED will be returned upon creating a new step if it shares its name and dimension_value with an existing step. If two steps represent a similar action, but have different dimension values, they should share the same name. For instance, if the same set of tests is run on two different platforms, the two steps should have the same name. - In response: always set - In create request: always set - In update request: never set',
      }),
    ),
    outcome: t.Optional(OutcomeSchema),
    runDuration: t.Optional(DurationSchema),
    state: t.Optional(
      t.UnionEnum(['unknownState', 'pending', 'inProgress', 'complete'], {
        description:
          'The initial state is IN_PROGRESS. The only legal state transitions are * IN_PROGRESS -> COMPLETE A PRECONDITION_FAILED will be returned if an invalid transition is requested. It is valid to create Step with a state set to COMPLETE. The state can only be set to COMPLETE once. A PRECONDITION_FAILED will be returned if the state is set to COMPLETE multiple times. - In response: always set - In create/update request: optional',
        default: undefined,
      }),
    ),
    stepId: t.Optional(
      t.String({
        description:
          'A unique identifier within a Execution for this Step. Returns INVALID_ARGUMENT if this field is set or overwritten by the caller. - In response: always set - In create/update request: never set',
      }),
    ),
    testExecutionStep: t.Optional(TestExecutionStepSchema),
    toolExecutionStep: t.Optional(ToolExecutionStepSchema),
  },
  {
    description:
      "A Step represents a single operation performed as part of Execution. A step can be used to represent the execution of a tool ( for example a test runner execution or an execution of a compiler). Steps can overlap (for instance two steps might have the same start time if some operations are done in parallel). Here is an example, let's consider that we have a continuous build is executing a test runner for each iteration. The workflow would look like: - user creates a Execution with id 1 - user creates a TestExecutionStep with id 100 for Execution 1 - user update TestExecutionStep with id 100 to add a raw xml log + the service parses the xml logs and returns a TestExecutionStep with updated TestResult(s). - user update the status of TestExecutionStep with id 100 to COMPLETE A Step can be updated until its state is set to COMPLETE at which points it becomes immutable. Next tag: 27",
  },
)

export const ListStepsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A continuation token to resume the query at the next item. If set, indicates that there are more steps to read, by calling list again with this value in the page_token field.',
      }),
    ),
    steps: t.Optional(t.Array(StepSchema, { description: 'Steps.' })),
  },
  { description: 'Response message for StepService.List.' },
)

export const TestCaseSchema = t.Object({
  elapsedTime: t.Optional(DurationSchema),
  endTime: t.Optional(TimestampSchema),
  skippedMessage: t.Optional(
    t.String({ description: 'Why the test case was skipped. Present only for skipped test case' }),
  ),
  stackTraces: t.Optional(
    t.Array(StackTraceSchema, {
      description:
        'The stack trace details if the test case failed or encountered an error. The maximum size of the stack traces is 100KiB, beyond which the stack track will be truncated. Zero if the test case passed.',
    }),
  ),
  startTime: t.Optional(TimestampSchema),
  status: t.Optional(
    t.UnionEnum(['passed', 'failed', 'error', 'skipped', 'flaky'], {
      description: 'The status of the test case. Required.',
      default: undefined,
    }),
  ),
  testCaseId: t.Optional(
    t.String({ description: 'A unique identifier within a Step for this Test Case.' }),
  ),
  testCaseReference: t.Optional(TestCaseReferenceSchema),
  toolOutputs: t.Optional(
    t.Array(ToolOutputReferenceSchema, {
      description:
        'References to opaque files of any format output by the tool execution. @OutputOnly',
    }),
  ),
})

export const ListTestCasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String()),
    testCases: t.Optional(t.Array(TestCaseSchema, { description: 'List of test cases.' })),
  },
  { description: 'Response message for StepService.ListTestCases.' },
)

export const LogcatCollectionErrorSchema = t.Object(
  {},
  { description: 'A warning that there were issues in logcat collection.' },
)

export const MemoryInfoSchema = t.Object({
  memoryCapInKibibyte: t.Optional(
    t.String({ description: 'Maximum memory that can be allocated to the process in KiB' }),
  ),
  memoryTotalInKibibyte: t.Optional(
    t.String({ description: 'Total memory available on the device in KiB' }),
  ),
})

export const NativeCrashSchema = t.Object(
  { stackTrace: t.Optional(StackTraceSchema) },
  { description: 'Additional details for a native crash.' },
)

export const PendingGoogleUpdateInsightSchema = t.Object(
  {
    nameOfGoogleLibrary: t.Optional(
      t.String({
        description: 'The name of the Google-provided library with the non-SDK API dependency.',
      }),
    ),
  },
  {
    description:
      'This insight indicates that the hidden API usage originates from a Google-provided library. Users need not take any action.',
  },
)

export const UpgradeInsightSchema = t.Object(
  {
    packageName: t.Optional(t.String({ description: 'The name of the package to be upgraded.' })),
    upgradeToVersion: t.Optional(
      t.String({
        description:
          'The suggested version to upgrade to. Optional: In case we are not sure which version solves this problem',
      }),
    ),
  },
  {
    description:
      'This insight is a recommendation to upgrade a given library to the specified version, in order to avoid dependencies on non-SDK APIs.',
  },
)

export const NonSdkApiInsightSchema = t.Object(
  {
    exampleTraceMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional sample stack traces, for which this insight applies (there should be at least one).',
      }),
    ),
    matcherId: t.Optional(
      t.String({
        description:
          'A unique ID, to be used for determining the effectiveness of this particular insight in the context of a matcher. (required)',
      }),
    ),
    pendingGoogleUpdateInsight: t.Optional(PendingGoogleUpdateInsightSchema),
    upgradeInsight: t.Optional(UpgradeInsightSchema),
  },
  { description: 'Non-SDK API insights (to address debugging solutions).' },
)

export const NonSdkApiSchema = t.Object(
  {
    apiSignature: t.Optional(t.String({ description: 'The signature of the Non-SDK API' })),
    exampleStackTraces: t.Optional(
      t.Array(t.String(), { description: 'Example stack traces of this API being called.' }),
    ),
    insights: t.Optional(
      t.Array(NonSdkApiInsightSchema, {
        description: 'Optional debugging insights for non-SDK API violations.',
      }),
    ),
    invocationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of times this API was observed to have been called.',
      }),
    ),
    list: t.Optional(
      t.UnionEnum(
        ['NONE', 'WHITE', 'BLACK', 'GREY', 'GREY_MAX_O', 'GREY_MAX_P', 'GREY_MAX_Q', 'GREY_MAX_R'],
        { description: 'Which list this API appears on', default: undefined },
      ),
    ),
  },
  {
    description:
      'A non-sdk API and examples of it being called along with other metadata See https://developer.android.com/distribute/best-practices/develop/restrictions-non-sdk-interfaces',
  },
)

export const NonSdkApiUsageViolationSchema = t.Object(
  {
    apiSignatures: t.Optional(
      t.Array(t.String(), { description: "Signatures of a subset of those hidden API's." }),
    ),
    uniqueApis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Total number of unique hidden API's accessed.",
      }),
    ),
  },
  { description: 'Additional details for a non-sdk API usage violation.' },
)

export const NonSdkApiUsageViolationReportSchema = t.Object(
  {
    exampleApis: t.Optional(
      t.Array(NonSdkApiSchema, { description: 'Examples of the detected API usages.' }),
    ),
    minSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum API level required for the application to run.',
      }),
    ),
    targetSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the API Level on which the application is designed to run.',
      }),
    ),
    uniqueApis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Total number of unique Non-SDK API's accessed.",
      }),
    ),
  },
  { description: 'Contains a summary and examples of non-sdk API usage violations.' },
)

export const OverlappingUIElementsSchema = t.Object(
  {
    resourceName: t.Optional(
      t.Array(t.String(), { description: 'Resource names of the overlapping screen elements' }),
    ),
    screenId: t.Optional(t.String({ description: 'The screen id of the elements' })),
  },
  {
    description:
      'A warning that Robo encountered a screen that has overlapping clickable elements; this may indicate a potential UI issue.',
  },
)

export const PerfEnvironmentSchema = t.Object(
  { cpuInfo: t.Optional(CPUInfoSchema), memoryInfo: t.Optional(MemoryInfoSchema) },
  { description: 'Encapsulates performance environment info' },
)

export const PerfMetricsSummarySchema = t.Object(
  {
    appStartTime: t.Optional(AppStartTimeSchema),
    executionId: t.Optional(t.String({ description: 'A tool results execution ID. @OutputOnly' })),
    graphicsStats: t.Optional(GraphicsStatsSchema),
    historyId: t.Optional(t.String({ description: 'A tool results history ID. @OutputOnly' })),
    perfEnvironment: t.Optional(PerfEnvironmentSchema),
    perfMetrics: t.Optional(
      t.Array(
        t.UnionEnum(['perfMetricTypeUnspecified', 'memory', 'cpu', 'network', 'graphics'], {
          default: undefined,
        }),
        { description: 'Set of resource collected' },
      ),
    ),
    projectId: t.Optional(t.String({ description: 'The cloud project @OutputOnly' })),
    stepId: t.Optional(t.String({ description: 'A tool results step ID. @OutputOnly' })),
  },
  { description: 'A summary of perf metrics collected and performance environment info' },
)

export const PerformedGoogleLoginSchema = t.Object(
  {},
  { description: 'A notification that Robo signed in with Google.' },
)

export const PerformedMonkeyActionsSchema = t.Object(
  {
    totalActions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of monkey actions performed during the crawl.',
      }),
    ),
  },
  { description: 'A notification that Robo performed some monkey actions.' },
)

export const ProjectSettingsSchema = t.Object(
  {
    defaultBucket: t.Optional(
      t.String({
        description:
          'The name of the Google Cloud Storage bucket to which results are written. By default, this is unset. In update request: optional In response: optional',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/settings In update request: never set In response: always set",
      }),
    ),
  },
  { description: 'Per-project settings for the Tool Results service.' },
)

export const PublishXunitXmlFilesRequestSchema = t.Object(
  {
    xunitXmlFiles: t.Optional(
      t.Array(FileReferenceSchema, {
        description:
          'URI of the Xunit XML files to publish. The maximum size of the file this reference is pointing to is 50MB. Required.',
      }),
    ),
  },
  { description: 'Request message for StepService.PublishXunitXmlFiles.' },
)

export const RoboScriptExecutionSchema = t.Object(
  {
    successfulActions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of Robo script actions executed successfully.',
      }),
    ),
    totalActions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of actions in the Robo script.',
      }),
    ),
  },
  { description: 'Execution stats for a user-provided Robo script.' },
)

export const StartActivityNotFoundSchema = t.Object(
  { action: t.Optional(t.String()), uri: t.Optional(t.String()) },
  { description: 'User provided intent failed to resolve to an activity.' },
)

export const UIElementTooDeepSchema = t.Object(
  {
    depth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The depth of the screen element',
      }),
    ),
    screenId: t.Optional(t.String({ description: 'The screen id of the element' })),
    screenStateId: t.Optional(t.String({ description: 'The screen state id of the element' })),
  },
  { description: 'A warning that the screen hierarchy is deeper than the recommended threshold.' },
)

export const UnspecifiedWarningSchema = t.Object(
  {},
  { description: 'Default unspecified warning.' },
)

export const UnusedRoboDirectiveSchema = t.Object(
  {
    resourceName: t.Optional(
      t.String({ description: 'The name of the resource that was unused.' }),
    ),
  },
  { description: 'Additional details of an unused robodirective.' },
)

export const UsedRoboDirectiveSchema = t.Object(
  {
    resourceName: t.Optional(t.String({ description: 'The name of the resource that was used.' })),
  },
  { description: 'Additional details of a used Robo directive.' },
)

export const UsedRoboIgnoreDirectiveSchema = t.Object(
  {
    resourceName: t.Optional(
      t.String({ description: 'The name of the resource that was ignored.' }),
    ),
  },
  {
    description:
      'Additional details of a used Robo directive with an ignore action. Note: This is a different scenario than unused directive.',
  },
)
