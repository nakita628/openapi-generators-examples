import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  APIErrorResponseSchema,
  DestinationHTTPMethodSchema,
  DestinationAuthMethodConfigSchema,
  VerificationConfigSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  RuleSchema,
  ConnectionSchema,
  ConnectionPaginatedResultSchema,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      operationId: 'getConnections',
      summary: 'Get connections',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'List of connections',
          content: { 'application/json': { schema: resolver(ConnectionPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by connection IDs'),
          ),
          name: v.pipe(
            v.union([
              v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
                ),
              ),
            ]),
            v.description('Filter by connection name'),
          ),
          destination_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
          source_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated source IDs'),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
          disabled_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Date the connection was disabled'),
          ),
          full_name: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9-_>\s]+$/), v.maxCodePoints(155)),
            v.description(
              'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
            ),
          ),
          paused_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Date the connection was paused'),
          ),
          order_by: v.pipe(
            v.union([
              v.picklist([
                'created_at',
                'updated_at',
                'sources.updated_at',
                'sources.created_at',
                'destinations.updated_at',
                'destinations.created_at',
              ]),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'created_at',
                    'updated_at',
                    'sources.updated_at',
                    'sources.created_at',
                    'destinations.updated_at',
                    'destinations.created_at',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections',
    describeRoute({
      operationId: 'upsertConnection',
      summary: 'Update or create a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    describeRoute({
      operationId: 'createConnection',
      summary: 'Create a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/count',
    describeRoute({
      operationId: 'countConnections',
      summary: 'Count connections',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'Count of connections',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  count: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Count of connections'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          destination_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
          source_id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated source IDs'),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
          disabled_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Date the connection was disabled'),
          ),
          paused_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Date the connection was paused'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    describeRoute({
      operationId: 'getConnection',
      summary: 'Get a single connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '410': {
          description: 'Gone',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id',
    describeRoute({
      operationId: 'updateConnection',
      summary: 'Update a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:id',
    describeRoute({
      operationId: 'deleteConnection',
      summary: 'Delete a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ id: v.pipe(v.string(), v.description('ID of the connection')) }),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/disable',
    describeRoute({
      operationId: 'disableConnection',
      summary: 'Disable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/archive',
    describeRoute({
      operationId: 'disableConnection_archive',
      summary: 'Disable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/enable',
    describeRoute({
      operationId: 'enableConnection',
      summary: 'Enable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/unarchive',
    describeRoute({
      operationId: 'enableConnection_unarchive',
      summary: 'Enable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/pause',
    describeRoute({
      operationId: 'pauseConnection',
      summary: 'Pause a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/unpause',
    describeRoute({
      operationId: 'unpauseConnection',
      summary: 'Unpause a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Connection ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
