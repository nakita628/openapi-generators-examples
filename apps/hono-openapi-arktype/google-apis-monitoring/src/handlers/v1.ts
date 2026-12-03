import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DashboardSchema,
  EmptySchema,
  HttpBodySchema,
  ListDashboardsResponseSchema,
  ListMetricsScopesByMonitoredProjectResponseSchema,
  MonitoredProjectSchema,
  OperationSchema,
  QueryExemplarsRequestSchema,
  QueryInstantRequestSchema,
  QueryLabelsRequestSchema,
  QueryRangeRequestSchema,
  QuerySeriesRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
    describeRoute({
      description:
        'Returns a list of every Metrics Scope that a specific MonitoredProject has been added to. The metrics scope representing the specified monitored project will always be the first entry in the response.',
      operationId: 'monitoring.locations.global.metricsScopes.listMetricsScopesByMonitoredProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ListMetricsScopesByMonitoredProjectResponseSchema),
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
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['locations'],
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
        'monitoredResourceContainer?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description:
        'Fetches a specific dashboard.This method requires the monitoring.dashboards.get permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string' })),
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
  .delete(
    '/v1/:name',
    describeRoute({
      description:
        'Deletes an existing custom dashboard.This method requires the monitoring.dashboards.delete permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string' })),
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
  .patch(
    '/v1/:name',
    describeRoute({
      description:
        'Replaces an existing custom dashboard with a new definition.This method requires the monitoring.dashboards.update permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string' })),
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
        'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', DashboardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name/location/:location/prometheus/api/v1/label/:label/values',
    describeRoute({
      description: 'Lists possible values for a given label name.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.label.values',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string', label: 'string' })),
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
        'end?': 'string',
        'match?': 'string',
        'start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/labels',
    describeRoute({
      description: 'Lists labels for metrics.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.labels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
    validator('json', QueryLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name/location/:location/prometheus/api/v1/metadata',
    describeRoute({
      description: 'Lists metadata for metrics.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.metadata.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
        'limit?': 'string',
        'metric?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query',
    describeRoute({
      description: 'Evaluate a PromQL query at a single point in time.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
    validator('json', QueryInstantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query_exemplars',
    describeRoute({
      description: 'Lists exemplars relevant to a given PromQL query,',
      operationId: 'monitoring.projects.location.prometheus.api.v1.query_exemplars',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
    validator('json', QueryExemplarsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/query_range',
    describeRoute({
      description: 'Evaluate a PromQL query with start, end time range.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.query_range',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
    validator('json', QueryRangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name/location/:location/prometheus/api/v1/series',
    describeRoute({
      description: 'Lists metadata for metrics.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.series',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpBodySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string', location: 'string' })),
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
    validator('json', QuerySeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/dashboards',
    describeRoute({
      description:
        'Lists the existing dashboards.This method requires the monitoring.dashboards.list permission on the specified project. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDashboardsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ parent: 'string' })),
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
    '/v1/:parent/dashboards',
    describeRoute({
      description:
        'Creates a new custom dashboard. For examples on how you can use this API to create dashboards, see Managing dashboards by API (https://cloud.google.com/monitoring/dashboards/api-dashboard). This method requires the monitoring.dashboards.create permission on the specified project. For more information about permissions, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ parent: 'string' })),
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
        'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', DashboardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/projects',
    describeRoute({
      description:
        'Adds a MonitoredProject with the given project ID to the specified Metrics Scope.',
      operationId: 'monitoring.locations.global.metricsScopes.projects.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['locations'],
    }),
    validator('param', type({ parent: 'string' })),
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
    validator('json', MonitoredProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
