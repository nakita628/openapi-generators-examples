import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateJobFromTemplateRequestSchema,
  DeleteSnapshotResponseSchema,
  GetDebugConfigRequestSchema,
  GetDebugConfigResponseSchema,
  GetTemplateResponseSchema,
  JobSchema,
  JobExecutionDetailsSchema,
  JobMetricsSchema,
  LaunchFlexTemplateRequestSchema,
  LaunchFlexTemplateResponseSchema,
  LaunchTemplateParametersSchema,
  LaunchTemplateResponseSchema,
  LeaseWorkItemRequestSchema,
  LeaseWorkItemResponseSchema,
  ListJobMessagesResponseSchema,
  ListJobsResponseSchema,
  ListSnapshotsResponseSchema,
  ReportWorkItemStatusRequestSchema,
  ReportWorkItemStatusResponseSchema,
  SendDebugCaptureRequestSchema,
  SendDebugCaptureResponseSchema,
  SendWorkerMessagesRequestSchema,
  SendWorkerMessagesResponseSchema,
  SnapshotSchema,
  SnapshotJobRequestSchema,
  StageExecutionDetailsSchema,
} from '../components'

export const v1b3Handler = new Hono()
  .post(
    '/v1b3/projects/:projectId/WorkerMessages',
    describeRoute({
      description: 'Send a worker_message to the service.',
      operationId: 'dataflow.projects.workerMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SendWorkerMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/jobs',
    describeRoute({
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListJobsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          location: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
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
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs',
    describeRoute({
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.jobs.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
          replaceJobId: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId',
    describeRoute({
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1b3/projects/:projectId/jobs/:jobId',
    describeRoute({
      description:
        'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/debug/getConfig',
    describeRoute({
      description: 'Get encoded debug configuration for component. Not cacheable.',
      operationId: 'dataflow.projects.jobs.debug.getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDebugConfigResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(GetDebugConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/debug/sendCapture',
    describeRoute({
      description: 'Send encoded debug capture data for component.',
      operationId: 'dataflow.projects.jobs.debug.sendCapture',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SendDebugCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId/messages',
    describeRoute({
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.messages.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListJobMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          endTime: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          minimumImportance: Schema.optionalKey(
            Schema.Literals([
              'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
              'JOB_MESSAGE_DEBUG',
              'JOB_MESSAGE_DETAILED',
              'JOB_MESSAGE_BASIC',
              'JOB_MESSAGE_WARNING',
              'JOB_MESSAGE_ERROR',
            ]),
          ),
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
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/jobs/:jobId/metrics',
    describeRoute({
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.jobs.getMetrics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobMetricsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/workItems:lease',
    describeRoute({
      description: 'Leases a dataflow WorkItem to run.',
      operationId: 'dataflow.projects.jobs.workItems.lease',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(LeaseWorkItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId/workItems:reportStatus',
    describeRoute({
      description: 'Reports the status of dataflow WorkItems leased by a worker.',
      operationId: 'dataflow.projects.jobs.workItems.reportStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(ReportWorkItemStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/jobs/:jobId:snapshot',
    describeRoute({
      description: 'Snapshot the state of a streaming job.',
      operationId: 'dataflow.projects.jobs.snapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, jobId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SnapshotJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/jobs:aggregated',
    describeRoute({
      description: 'List the jobs of a project across all regions.',
      operationId: 'dataflow.projects.jobs.aggregated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListJobsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          location: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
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
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/WorkerMessages',
    describeRoute({
      description: 'Send a worker_message to the service.',
      operationId: 'dataflow.projects.locations.workerMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SendWorkerMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/flexTemplates:launch',
    describeRoute({
      description: 'Launch a job with a FlexTemplate.',
      operationId: 'dataflow.projects.locations.flexTemplates.launch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LaunchFlexTemplateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(LaunchFlexTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs',
    describeRoute({
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListJobsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          name: Schema.optionalKey(Schema.String),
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
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs',
    describeRoute({
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.locations.jobs.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          replaceJobId: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId',
    describeRoute({
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId',
    describeRoute({
      description:
        'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          updateMask: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/getConfig',
    describeRoute({
      description: 'Get encoded debug configuration for component. Not cacheable.',
      operationId: 'dataflow.projects.locations.jobs.debug.getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDebugConfigResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(GetDebugConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/debug/sendCapture',
    describeRoute({
      description: 'Send encoded debug capture data for component.',
      operationId: 'dataflow.projects.locations.jobs.debug.sendCapture',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SendDebugCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/executionDetails',
    describeRoute({
      description:
        'Request detailed information about the execution status of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
      operationId: 'dataflow.projects.locations.jobs.getExecutionDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobExecutionDetailsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/messages',
    describeRoute({
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.messages.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListJobMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          endTime: Schema.optionalKey(Schema.String),
          minimumImportance: Schema.optionalKey(
            Schema.Literals([
              'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
              'JOB_MESSAGE_DEBUG',
              'JOB_MESSAGE_DETAILED',
              'JOB_MESSAGE_BASIC',
              'JOB_MESSAGE_WARNING',
              'JOB_MESSAGE_ERROR',
            ]),
          ),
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
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/metrics',
    describeRoute({
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      operationId: 'dataflow.projects.locations.jobs.getMetrics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobMetricsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/snapshots',
    describeRoute({
      description: 'Lists snapshots.',
      operationId: 'dataflow.projects.locations.jobs.snapshots.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/stages/:stageId/executionDetails',
    describeRoute({
      description:
        'Request detailed information about the execution status of a stage of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
      operationId: 'dataflow.projects.locations.jobs.stages.getExecutionDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StageExecutionDetailsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          stageId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          endTime: Schema.optionalKey(Schema.String),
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
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:lease',
    describeRoute({
      description: 'Leases a dataflow WorkItem to run.',
      operationId: 'dataflow.projects.locations.jobs.workItems.lease',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(LeaseWorkItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId/workItems:reportStatus',
    describeRoute({
      description: 'Reports the status of dataflow WorkItems leased by a worker.',
      operationId: 'dataflow.projects.locations.jobs.workItems.reportStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(ReportWorkItemStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/jobs/:jobId:snapshot',
    describeRoute({
      description: 'Snapshot the state of a streaming job.',
      operationId: 'dataflow.projects.locations.jobs.snapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SnapshotJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/snapshots',
    describeRoute({
      description: 'Lists snapshots.',
      operationId: 'dataflow.projects.locations.snapshots.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          jobId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    describeRoute({
      description: 'Gets information about a snapshot.',
      operationId: 'dataflow.projects.locations.snapshots.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          location: Schema.String,
          snapshotId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1b3/projects/:projectId/locations/:location/snapshots/:snapshotId',
    describeRoute({
      description: 'Deletes a snapshot.',
      operationId: 'dataflow.projects.locations.snapshots.delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          location: Schema.String,
          snapshotId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates',
    describeRoute({
      description:
        'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.locations.templates.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(CreateJobFromTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/locations/:location/templates:get',
    describeRoute({
      description: 'Get the template associated with a template.',
      operationId: 'dataflow.projects.locations.templates.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTemplateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          gcsPath: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/locations/:location/templates:launch',
    describeRoute({
      description: 'Launch a template.',
      operationId: 'dataflow.projects.locations.templates.launch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LaunchTemplateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, location: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
          'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
          gcsPath: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LaunchTemplateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/snapshots',
    describeRoute({
      description: 'Lists snapshots.',
      operationId: 'dataflow.projects.snapshots.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          jobId: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1b3/projects/:projectId/snapshots',
    describeRoute({
      description: 'Deletes a snapshot.',
      operationId: 'dataflow.projects.deleteSnapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
          snapshotId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/snapshots/:snapshotId',
    describeRoute({
      description: 'Gets information about a snapshot.',
      operationId: 'dataflow.projects.snapshots.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, snapshotId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          location: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/templates',
    describeRoute({
      description:
        'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
      operationId: 'dataflow.projects.templates.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(CreateJobFromTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1b3/projects/:projectId/templates:get',
    describeRoute({
      description: 'Get the template associated with a template.',
      operationId: 'dataflow.projects.templates.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTemplateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          gcsPath: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1b3/projects/:projectId/templates:launch',
    describeRoute({
      description: 'Launch a template.',
      operationId: 'dataflow.projects.templates.launch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LaunchTemplateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
          'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
          gcsPath: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LaunchTemplateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
