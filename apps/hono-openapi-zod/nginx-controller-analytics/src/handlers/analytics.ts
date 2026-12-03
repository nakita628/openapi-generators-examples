import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlertSchema,
  AlertRuleSchema,
  ErrorModelSchema,
  TimeSchema,
  MetricQueryResultSchema,
  ListMetricsDescriptionsResponseSchema,
  MetricDescriptionRecordSchema,
  ListDimensionsDescriptionsResponseSchema,
  DimensionDescriptionRecordSchema,
  EventQueryResultSchema,
  EventSchema,
  ForwarderSchema,
  ForwarderListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalResponse,
  NotFoundResponse,
  ConflictResponse,
} from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/alerts/rules',
    describeRoute({
      tags: ['Alerts'],
      summary: 'List all Alert Rules',
      operationId: 'listAlertRules',
      description: 'Returns a list of all the Alert Rule resources.',
      responses: {
        '200': {
          description: 'Successfully retrieved a list of all the Alert Rule resources.',
          content: { 'application/json': { schema: resolver(z.array(AlertRuleSchema)) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/alerts/rules',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Create an Alert Rule',
      description: 'Creates a new Alert Rule resource.',
      operationId: 'createAlertRule',
      responses: {
        '201': {
          description: 'Successfully created the specified Alert Rule resource.',
          content: { 'application/json': { schema: resolver(AlertRuleSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '409': {
          description: 'The request failed due to a naming conflict with an existing resource.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Get an Alert Rule',
      description: 'Returns information for the specified Alert Rule.',
      operationId: 'getAlertRule',
      responses: {
        '200': {
          description: 'Successfully returned the requested Alert Rule resource.',
          content: { 'application/json': { schema: resolver(AlertRuleSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Upsert an Alert Rule',
      description: 'Creates a new Alert Rule or updates an existing Alert Rule resource.',
      operationId: 'updateAlertRule',
      responses: {
        '200': {
          description: 'Successfully updated the specified Alert Rule resource.',
          content: { 'application/json': { schema: resolver(AlertRuleSchema) } },
        },
        '201': {
          description: 'Successfully created the specified Alert Rule resource.',
          content: { 'application/json': { schema: resolver(AlertRuleSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ alertRuleName: z.string() })),
    validator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Delete an Alert Rule',
      description: 'Deletes the specified Alert Rule resource.',
      operationId: 'deleteAlertRule',
      responses: {
        '204': { description: 'Successfully deleted the specified Alert Rule resource.' },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Get ongoing Alerts',
      description: 'Returns information about Alerts for the specified Alert Rule.',
      operationId: 'getAlerts',
      responses: {
        '200': {
          description: 'Successfully returned the requested Alerts.',
          content: { 'application/json': { schema: resolver(z.array(AlertSchema)) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Get Alert',
      description: 'Returns information about the requested Alert for the specified Alert Rule.',
      operationId: 'getAlert',
      responses: {
        '200': {
          description: 'Successfully returned the requested Alert.',
          content: { 'application/json': { schema: resolver(AlertSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ alertRuleName: z.string(), alertId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/catalogs/metrics',
    describeRoute({
      tags: ['Catalogs'],
      summary: 'List the Metrics Catalog',
      operationId: 'listMetricsDescriptions',
      description:
        'Lists all of the Metric resources in the Catalog.\n\nThe Metrics Catalog contains the definitions for all of the available NGINX and NGINX Controller Agent metrics.\nYou can use the Catalogs API to find information about the available Metrics, then use those Metrics to refine your Analytics data queries.\n',
      responses: {
        '200': {
          description: 'Successfully returned the Metrics Catalog list.',
          content: {
            'application/json': { schema: resolver(ListMetricsDescriptionsResponseSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/catalogs/metrics/:metricName',
    describeRoute({
      tags: ['Catalogs'],
      summary: 'Get a Metric Description',
      operationId: 'getMetricDescription',
      description: 'Gets the description of the specified Metric.\n',
      responses: {
        '200': {
          description: 'Successfully returned the requested Metric resource.',
          content: { 'application/json': { schema: resolver(MetricDescriptionRecordSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description: 'The specified Metric resource was not found.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ metricName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/catalogs/dimensions',
    describeRoute({
      tags: ['Catalogs'],
      summary: 'List the Dimensions Catalog',
      operationId: 'listDimensionsDescriptions',
      description:
        'Lists all of the Dimension resources in the Catalog.\n\nDimensions provide a means of refining the data returned by metrics and events queries.\nYou can use the List Dimensions Catalog endpoint to find out what Dimensions are available.\nThen, use the Get a Dimension endpoint to find out more about a specific dimension.\n',
      responses: {
        '200': {
          description: 'Successfully returned the requested Dimension resource.',
          content: {
            'application/json': { schema: resolver(ListDimensionsDescriptionsResponseSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    describeRoute({
      tags: ['Catalogs'],
      summary: 'Get a Dimension Description',
      operationId: 'getDimensionDescription',
      description: 'Gets the description of the specified Dimension resource.\n',
      responses: {
        '200': {
          description: 'Successfully returned the requested Dimension resource.',
          content: { 'application/json': { schema: resolver(DimensionDescriptionRecordSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
        '404': {
          description: 'The specified Dimension resource was not found.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator('param', z.object({ dimensionName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    describeRoute({
      tags: ['Events'],
      summary: 'Get Events',
      operationId: 'queryEvents',
      description: 'Returns a list of system Events.',
      responses: {
        '200': {
          description: 'Successfully returned the requested Events.',
          content: { 'application/json': { schema: resolver(EventQueryResultSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        filter: z
          .string()
          .meta({
            examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['name ASC,timestamp DESC'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ examples: ['1573653786'] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        includeTotal: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events/:id',
    describeRoute({
      tags: ['Events'],
      summary: 'Get an Event',
      operationId: 'queryEventsById',
      description: 'Returns the specified Event.',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested Event.',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/forwarders',
    describeRoute({
      tags: ['Forwarders'],
      summary: 'Get a list of Forwarders.',
      description: 'Returns a list of all Forwarder resources.',
      operationId: 'listForwarders',
      responses: {
        '200': {
          description: 'Successfully retrieved a list of all Forwarder resources.',
          content: { 'application/json': { schema: resolver(ForwarderListResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/forwarders',
    describeRoute({
      tags: ['Forwarders'],
      summary: 'Create a Forwarder',
      description: 'Creates a new Forwarder resource.',
      operationId: 'createForwarder',
      responses: {
        '202': {
          description:
            'The request to create a Forwarder resource succeeded. The resource will be created when the configuration is complete.',
          content: { 'application/json': { schema: resolver(ForwarderSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalResponse,
      },
    }),
    validator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/forwarders/:forwarderName',
    describeRoute({
      tags: ['Forwarders'],
      summary: 'Get a Forwarder',
      operationId: 'getForwarder',
      description: 'Gets information about an existing Forwarder resource.',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested Forwarder resource.',
          content: { 'application/json': { schema: resolver(ForwarderSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', z.object({ forwarderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    describeRoute({
      tags: ['Forwarders'],
      summary: 'Create or update a Forwarder',
      description: 'Creates new or updates an existing Forwarder resource.',
      operationId: 'updateForwarder',
      responses: {
        '202': {
          description: 'Successfully initialized the update process of a Forwarder resource.',
          content: { 'application/json': { schema: resolver(ForwarderSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', z.object({ forwarderName: z.string() })),
    validator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    describeRoute({
      tags: ['Forwarders'],
      summary: 'Delete a Forwarder',
      operationId: 'deleteForwarder',
      description: 'Deletes a Forwarder resource.',
      responses: {
        '202': {
          description:
            'The request to delete a Forwarder resource succeeded. The resource is marked for deletion.',
          content: { 'application/json': { schema: resolver(ForwarderSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', z.object({ forwarderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Get Metrics',
      operationId: 'queryMetrics',
      description:
        'Returns system Metrics data based on the query parameters provided.\n\nSupports filtering based on name and/or timestamp; aggregation over a configurable time span; and grouping by dimension.\n',
      responses: {
        '200': {
          description: 'Successfully returned the requested Metrics data.',
          content: { 'application/json': { schema: resolver(MetricQueryResultSchema) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        names: z
          .string()
          .meta({ examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'] }),
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        resolution: z
          .string()
          .meta({ examples: ['30s'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
        seriesLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [25] })
          .exactOptional(),
        orderSeriesBy: z
          .string()
          .default('SUM DESC')
          .meta({ examples: ['MAX DESC'] })
          .exactOptional(),
        dimensions: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
