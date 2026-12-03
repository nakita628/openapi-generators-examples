import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ContentSchema,
  CreateProjectRequestSchema,
  DeploymentSchema,
  DeploymentConfigSchema,
  EmptySchema,
  ExecutionRequestSchema,
  ListDeploymentsResponseSchema,
  ListScriptProcessesResponseSchema,
  ListUserProcessesResponseSchema,
  ListVersionsResponseSchema,
  MetricsSchema,
  OperationSchema,
  ProjectSchema,
  UpdateDeploymentRequestSchema,
  VersionSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/processes',
    describeRoute({
      description:
        'List information about processes made by or on behalf of a user, such as process type and current status.',
      operationId: 'script.processes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListUserProcessesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.processes'],
          Oauth2c: ['https://www.googleapis.com/auth/script.processes'],
        },
      ],
      tags: ['processes'],
    }),
    validator(
      'query',
      type({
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
        'userProcessFilter.deploymentId?': 'string',
        'userProcessFilter.endTime?': 'string',
        'userProcessFilter.functionName?': 'string',
        'userProcessFilter.projectName?': 'string',
        'userProcessFilter.scriptId?': 'string',
        'userProcessFilter.startTime?': 'string',
        'userProcessFilter.statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
          ).array(),
        ),
        'userProcessFilter.types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
          ).array(),
        ),
        'userProcessFilter.userAccessLevels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/processes:listScriptProcesses',
    describeRoute({
      description:
        "List information about a script's executed processes, such as process type and current status.",
      operationId: 'script.processes.listScriptProcesses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListScriptProcessesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.processes'],
          Oauth2c: ['https://www.googleapis.com/auth/script.processes'],
        },
      ],
      tags: ['processes'],
    }),
    validator(
      'query',
      type({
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
        'scriptId?': 'string',
        'scriptProcessFilter.deploymentId?': 'string',
        'scriptProcessFilter.endTime?': 'string',
        'scriptProcessFilter.functionName?': 'string',
        'scriptProcessFilter.startTime?': 'string',
        'scriptProcessFilter.statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
          ).array(),
        ),
        'scriptProcessFilter.types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
          ).array(),
        ),
        'scriptProcessFilter.userAccessLevels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    describeRoute({
      description:
        'Creates a new, empty script project with no script files and a base manifest file.',
      operationId: 'script.projects.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', CreateProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId',
    describeRoute({
      description: "Gets a script project's metadata.",
      operationId: 'script.projects.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/content',
    describeRoute({
      description:
        'Gets the content of the script project, including the code source and metadata for each script file.',
      operationId: 'script.projects.getContent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
        'versionNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:scriptId/content',
    describeRoute({
      description:
        'Updates the content of the specified script project. This content is stored as the HEAD version, and is used when the script is executed as a trigger, in the script editor, in add-on preview mode, or as a web app or Apps Script API in development mode. This clears all the existing files in the project.',
      operationId: 'script.projects.updateContent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', ContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/deployments',
    describeRoute({
      description: 'Lists the deployments of an Apps Script project.',
      operationId: 'script.projects.deployments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDeploymentsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:scriptId/deployments',
    describeRoute({
      description: 'Creates a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', DeploymentConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    describeRoute({
      description: 'Gets a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string', deploymentId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    describeRoute({
      description: 'Updates a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string', deploymentId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:scriptId/deployments/:deploymentId',
    describeRoute({
      description: 'Deletes a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string', deploymentId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/metrics',
    describeRoute({
      description: 'Get metrics data for scripts, such as number of executions and active users.',
      operationId: 'script.projects.getMetrics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetricsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.metrics'],
          Oauth2c: ['https://www.googleapis.com/auth/script.metrics'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
        'metricsFilter.deploymentId?': 'string',
        'metricsGranularity?': "'UNSPECIFIED_GRANULARITY' | 'WEEKLY' | 'DAILY'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/versions',
    describeRoute({
      description: 'List the versions of a script project.',
      operationId: 'script.projects.versions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVersionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:scriptId/versions',
    describeRoute({
      description:
        'Creates a new immutable version using the current code, with a unique version number.',
      operationId: 'script.projects.versions.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VersionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:scriptId/versions/:versionNumber',
    describeRoute({
      description: 'Gets a version of a script project.',
      operationId: 'script.projects.versions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VersionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        scriptId: 'string',
        versionNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/scripts/:scriptId:run',
    describeRoute({
      description:
        'Runs a function in an Apps Script project. The script project must be deployed for use with the Apps Script API and the calling application must share the same Cloud Platform project. This method requires authorization with an OAuth 2.0 token that includes at least one of the scopes listed in the [Authorization](#authorization-scopes) section; script projects that do not require authorization cannot be executed through this API. To find the correct scopes to include in the authentication token, open the script project **Overview** page and scroll down to "Project OAuth Scopes." The error `403, PERMISSION_DENIED: The caller does not have permission` indicates that the Cloud Platform project used to authorize the request is not the same as the one used by the script.',
      operationId: 'script.scripts.run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.google.com/calendar/feeds'],
          Oauth2c: ['https://www.google.com/calendar/feeds'],
        },
        {
          Oauth2: ['https://www.google.com/m8/feeds'],
          Oauth2c: ['https://www.google.com/m8/feeds'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.group'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.group'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admin.directory.user'],
          Oauth2c: ['https://www.googleapis.com/auth/admin.directory.user'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/documents'],
          Oauth2c: ['https://www.googleapis.com/auth/documents'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms'],
          Oauth2c: ['https://www.googleapis.com/auth/forms'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.currentonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.currentonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/groups'],
          Oauth2c: ['https://www.googleapis.com/auth/groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['scripts'],
    }),
    validator('param', type({ scriptId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    validator('json', ExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
