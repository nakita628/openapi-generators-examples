import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelTestMatrixResponseSchema,
  ClientInfoSchema,
  EnvironmentMatrixSchema,
  GetApkDetailsResponseSchema,
  ResultStorageSchema,
  TestEnvironmentCatalogSchema,
  TestExecutionSchema,
  TestMatrixSchema,
  TestSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ApplicationDetailServiceGetApkDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'gcsPath?': type('string').describe(
          'A path to a file in Google Cloud Storage. Example: gs://build-app-1414623860166/app%40debug-unaligned.apk These paths are expected to be url encoded (percent encoding)',
        ),
      }),
    )
    .output(GetApkDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatrices: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        'requestId?': 'string',
        'clientInfo?': ClientInfoSchema.describe(
          'Information about the client which invoked the test.',
        ),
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
        'resultStorage?': ResultStorageSchema.describe(
          'Required. Where the results for the matrix are written.',
        ),
        'state?': type(
          "'TEST_STATE_UNSPECIFIED' | 'VALIDATING' | 'PENDING' | 'RUNNING' | 'FINISHED' | 'ERROR' | 'UNSUPPORTED_ENVIRONMENT' | 'INCOMPATIBLE_ENVIRONMENT' | 'INCOMPATIBLE_ARCHITECTURE' | 'CANCELLED' | 'INVALID'",
        ).describe('Output only. Indicates the current progress of the test matrix.'),
        'testExecutions?': type(TestExecutionSchema)
          .array()
          .describe(
            'Output only. The list of test executions that the service creates for this matrix.',
          ),
        'testMatrixId?': type('string').describe('Output only. Unique id set by the service.'),
        'testSpecification?': TestSpecificationSchema.describe('Required. How to run the test.'),
        'timestamp?': type('string').describe(
          'Output only. The time this test matrix was initially created.',
        ),
      }),
    )
    .output(TestMatrixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdTestMatricesTestMatrixId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        testMatrixId: 'string',
      }),
    )
    .output(TestMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdTestMatricesTestMatrixIdCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        projectId: 'string',
        testMatrixId: 'string',
      }),
    )
    .output(CancelTestMatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TestEnvironmentCatalogEnvironmentType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        environmentType:
          "'ENVIRONMENT_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'NETWORK_CONFIGURATION' | 'PROVIDED_SOFTWARE' | 'DEVICE_IP_BLOCKS'",
        'projectId?': 'string',
      }),
    )
    .output(TestEnvironmentCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
