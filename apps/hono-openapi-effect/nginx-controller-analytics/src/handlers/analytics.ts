import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertRuleSchema))),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '409': {
          description: 'The request failed due to a naming conflict with an existing resource.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AlertRuleSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '201': {
          description: 'Successfully created the specified Alert Rule resource.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AlertRuleSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertSchema))),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertRuleName: Schema.String,
          alertId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMetricsDescriptionsResponseSchema)),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricDescriptionRecordSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description: 'The specified Metric resource was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDimensionsDescriptionsResponseSchema)),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DimensionDescriptionRecordSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description: 'The specified Dimension resource was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dimensionName: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventQueryResultSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "category IN ('agent','controller') AND level='debug' AND count > 100",
              ],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name ASC,timestamp DESC'] }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1573653786'] }),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          includeTotal: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['00112233-4455-6677-8899-aabbccddeeff'],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForwarderListResponseSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ForwarderSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ForwarderSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricQueryResultSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          names: Schema.String.annotate({
            jsonSchemaExamples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30s'] })),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
          seriesLimit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [25] }),
          ),
          orderSeriesBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SUM DESC')),
          ).annotate({ jsonSchemaExamples: ['MAX DESC'] }),
          dimensions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
