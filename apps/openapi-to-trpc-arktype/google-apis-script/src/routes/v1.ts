import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentSchema,
  DeploymentConfigSchema,
  DeploymentSchema,
  EmptySchema,
  FileSchema,
  ListDeploymentsResponseSchema,
  ListScriptProcessesResponseSchema,
  ListUserProcessesResponseSchema,
  ListVersionsResponseSchema,
  MetricsSchema,
  OperationSchema,
  ProjectSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Processes: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'userProcessFilter.deploymentId?': 'string',
        'userProcessFilter.endTime?': 'string',
        'userProcessFilter.functionName?': 'string',
        'userProcessFilter.projectName?': 'string',
        'userProcessFilter.scriptId?': 'string',
        'userProcessFilter.startTime?': 'string',
        'userProcessFilter.statuses?': type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
        'userProcessFilter.types?': type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
        'userProcessFilter.userAccessLevels?': type(
          "'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'",
        ).array(),
      }),
    )
    .output(ListUserProcessesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProcessesListScriptProcesses: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'scriptId?': 'string',
        'scriptProcessFilter.deploymentId?': 'string',
        'scriptProcessFilter.endTime?': 'string',
        'scriptProcessFilter.functionName?': 'string',
        'scriptProcessFilter.startTime?': 'string',
        'scriptProcessFilter.statuses?': type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
        'scriptProcessFilter.types?': type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
        'scriptProcessFilter.userAccessLevels?': type(
          "'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'",
        ).array(),
      }),
    )
    .output(ListScriptProcessesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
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
        'parentId?': type('string').describe(
          'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
        ),
        'title?': type('string').describe('The title for the project.'),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptId: t.procedure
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
        scriptId: 'string',
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdContent: t.procedure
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
        scriptId: 'string',
        'versionNumber?': 'number.integer',
      }),
    )
    .output(ContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsScriptIdContent: t.procedure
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
        scriptId: 'string',
        'files?': type(FileSchema)
          .array()
          .describe(
            'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
          ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdDeployments: t.procedure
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
        scriptId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsScriptIdDeployments: t.procedure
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
        scriptId: 'string',
        'description?': type('string').describe('The description for this deployment.'),
        'manifestFileName?': type('string').describe('The manifest file name for this deployment.'),
        'versionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The version number on which this deployment is based.'),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdDeploymentsDeploymentId: t.procedure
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
        scriptId: 'string',
        deploymentId: 'string',
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsScriptIdDeploymentsDeploymentId: t.procedure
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
        scriptId: 'string',
        deploymentId: 'string',
        'deploymentConfig?': DeploymentConfigSchema.describe('The deployment configuration.'),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsScriptIdDeploymentsDeploymentId: t.procedure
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
        scriptId: 'string',
        deploymentId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdMetrics: t.procedure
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
        scriptId: 'string',
        'metricsFilter.deploymentId?': 'string',
        'metricsGranularity?': "'UNSPECIFIED_GRANULARITY' | 'WEEKLY' | 'DAILY'",
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdVersions: t.procedure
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
        scriptId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsScriptIdVersions: t.procedure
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
        scriptId: 'string',
        'createTime?': type('string').describe('When the version was created.'),
        'description?': type('string').describe('The description for this version.'),
        'versionNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsScriptIdVersionsVersionNumber: t.procedure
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
        scriptId: 'string',
        versionNumber: 'number.integer',
      }),
    )
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScriptsScriptIdRun: t.procedure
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
        scriptId: 'string',
        'devMode?': type('boolean').describe(
          'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
        ),
        'function?': type('string').describe(
          'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
        ),
        'parameters?': type('unknown[]').describe(
          'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
        ),
        'sessionState?': type('string').describe(
          '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
