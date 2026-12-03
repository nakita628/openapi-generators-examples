import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(AlertRuleSchema))),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '409': {
          description: 'The request failed due to a naming conflict with an existing resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AlertRuleSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertRuleName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '201': {
          description: 'Successfully created the specified Alert Rule resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertRuleSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertRuleName: Type.String() }))),
    validator('json', toStandardSchemaV1(AlertRuleSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertRuleName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AlertSchema))) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alertRuleName: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlertSchema)) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description:
            'The resource defined in the URI could not be found. Check the URI for errors and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '500': {
          description: 'The request cannot be processed because of an internal server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ alertRuleName: Type.String(), alertId: Type.String({ format: 'uuid' }) }),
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
              schema: resolver(toStandardSchemaV1(ListMetricsDescriptionsResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(MetricDescriptionRecordSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description: 'The specified Metric resource was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ metricName: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ListDimensionsDescriptionsResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(DimensionDescriptionRecordSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
        '404': {
          description: 'The specified Dimension resource was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dimensionName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(EventQueryResultSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(TimeSchema),
          endTime: Type.Optional(TimeSchema),
          filter: Type.Optional(
            Type.String({
              examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
            }),
          ),
          orderBy: Type.Optional(Type.String({ examples: ['name ASC,timestamp DESC'] })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String({ examples: ['1573653786'] })),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeTotal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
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
              schema: resolver(toStandardSchemaV1(ForwarderListResponseSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ForwarderSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ forwarderName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ forwarderName: Type.String() }))),
    validator('json', toStandardSchemaV1(ForwarderSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ForwarderSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ forwarderName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MetricQueryResultSchema)) },
          },
        },
        '400': {
          description:
            'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          names: Type.String({
            examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
          startTime: Type.Optional(TimeSchema),
          endTime: Type.Optional(TimeSchema),
          resolution: Type.Optional(Type.String({ examples: ['30s'] })),
          filter: Type.Optional(
            Type.String({
              examples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
          groupBy: Type.Optional(Type.String({ examples: ['app,environment'] })),
          seriesLimit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderSeriesBy: Type.Optional(
            Type.String({ examples: ['MAX DESC'], default: 'SUM DESC' }),
          ),
          dimensions: Type.Optional(Type.String({ examples: ['app,environment'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
