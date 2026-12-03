import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  WebsetsTeamInfoSchema,
  CreateWebsetParametersSchema,
  CreateEnrichmentParametersSchema,
  UpdateWebsetRequestSchema,
  CreateWebsetSearchParametersSchema,
  UpdateEnrichmentParametersSchema,
  PreviewWebsetParametersSchema,
  CreateMonitorParametersSchema,
  UpdateMonitorSchema,
  CreateImportParametersSchema,
  UpdateImportSchema,
  CreateWebhookParametersSchema,
  EventTypeSchema,
  UpdateWebhookParametersSchema,
  WebsetSchema,
  WebsetSearchSchema,
  ImportSchema,
  WebsetEnrichmentSchema,
  MonitorSchema,
  MonitorRunSchema,
  ListWebsetsResponseSchema,
  GetWebsetResponseSchema,
  WebsetItemSchema,
  ListWebsetItemResponseSchema,
  PreviewWebsetResponseSchema,
  ListMonitorsResponseSchema,
  ListMonitorRunsResponseSchema,
  CreateImportResponseSchema,
  ListImportsResponseSchema,
  WebhookSchema,
  ListWebhooksResponseSchema,
  ListWebhookAttemptsResponseSchema,
  ListEventsResponseSchema,
  EventSchema,
} from '../components'

export const v0Handler = new Hono()
  .get(
    '/v0/teams/me',
    describeRoute({
      operationId: 'teams-me-get',
      summary: 'Get team info',
      description:
        'Returns information about the authenticated team, including current concurrency usage and limits.',
      tags: ['Teams'],
      responses: {
        '200': {
          description: 'Team information retrieved successfully',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebsetsTeamInfoSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets',
    describeRoute({
      operationId: 'websets-list',
      summary: 'List all Websets',
      description:
        'Returns a list of Websets.\n\nYou can paginate through the results using the `cursor` parameter.\n\nYou can filter results using the `search` parameter to find Websets by ID, external ID, or title.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of Websets',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebsetsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets',
    describeRoute({
      operationId: 'websets-create',
      summary: 'Create a Webset',
      description:
        'Creates a new Webset with optional search, import, and enrichment configurations. The Webset will automatically begin processing once created.\n\nYou can specify an `externalId` to reference the Webset with your own identifiers for easier integration.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '201': {
          description: 'Webset created',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSchema)) },
          },
        },
        '409': {
          description: 'Webset with this externalId already exists',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebsetParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:id',
    describeRoute({
      operationId: 'websets-get',
      summary: 'Get a Webset',
      description:
        'Returns a Webset by `id` or `externalId`, including its status, searches, imports, enrichments, and monitors.\n\nPass `expand=items` to include up to the first 100 items in the response.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetWebsetResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Webset not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('items'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:id',
    describeRoute({
      operationId: 'websets-update',
      summary: 'Update a Webset',
      description:
        'Updates the `title` or `metadata` of a Webset. Searches, imports, and enrichments are managed through their own endpoints.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset updated',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSchema)) },
          },
        },
        '404': {
          description: 'Webset not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWebsetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:id',
    describeRoute({
      operationId: 'websets-delete',
      summary: 'Delete a Webset',
      description:
        'Deletes a Webset.\n\nOnce deleted, the Webset and all its Items will no longer be available.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset deleted',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSchema)) },
          },
        },
        '404': {
          description: 'Webset not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:id/cancel',
    describeRoute({
      operationId: 'websets-cancel',
      summary: 'Cancel a running Webset',
      description:
        'Cancels all operations being performed on a Webset.\n\nAny enrichment or search will be stopped and the Webset will be marked as `idle`.',
      tags: ['Websets'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset canceled',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/searches',
    describeRoute({
      operationId: 'websets-searches-create',
      summary: 'Create a Search',
      description:
        'Creates a new Search for the Webset.\n\nThe default behavior is to reuse the previous Search results and evaluate them against the new criteria.',
      tags: ['Searches'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset Search created',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateWebsetSearchParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/searches/:id',
    describeRoute({
      operationId: 'websets-searches-get',
      summary: 'Get a Search',
      description: 'Gets a Search by id',
      tags: ['Searches'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Search retrieved',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/searches/:id/cancel',
    describeRoute({
      operationId: 'websets-searches-cancel',
      summary: 'Cancel a running Search',
      description:
        'Cancels a currently running Search.\n\nYou can cancel all searches at once by using the `websets/:webset/cancel` endpoint.',
      tags: ['Searches'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Search canceled',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments',
    describeRoute({
      operationId: 'websets-enrichments-create',
      summary: 'Create an Enrichment',
      description: 'Create an Enrichment for a Webset.',
      tags: ['Enrichments'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Enrichment created',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebsetEnrichmentSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateEnrichmentParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/enrichments/:id',
    describeRoute({
      operationId: 'websets-enrichments-get',
      summary: 'Get an Enrichment',
      description:
        'Returns an Enrichment configured on a Webset, including its status, description, format, and options.',
      tags: ['Enrichments'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Enrichment',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebsetEnrichmentSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/enrichments/:id',
    describeRoute({
      operationId: 'websets-enrichments-delete',
      summary: 'Delete an Enrichment',
      description:
        'When deleting an Enrichment, any running enrichments will be canceled and all existing `enrichment_result` generated by this Enrichment will no longer be available.',
      tags: ['Enrichments'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Enrichment deleted',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebsetEnrichmentSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/websets/:webset/enrichments/:id',
    describeRoute({
      operationId: 'websets-enrichments-update',
      summary: 'Update an Enrichment',
      description: 'Update an Enrichment configuration for a Webset.',
      tags: ['Enrichments'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: '',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateEnrichmentParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments/:id/cancel',
    describeRoute({
      operationId: 'websets-enrichments-cancel',
      summary: 'Cancel a running Enrichment',
      description:
        'All running enrichments will be canceled. You can not resume an Enrichment after it has been canceled.',
      tags: ['Enrichments'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Enrichment cancelled',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebsetEnrichmentSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items/:id',
    describeRoute({
      operationId: 'websets-items-get',
      summary: 'Get an Item',
      description: 'Returns a Webset Item.',
      tags: ['Items'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset Item',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/items/:id',
    describeRoute({
      operationId: 'websets-items-delete',
      summary: 'Delete an Item',
      description:
        'Deletes an Item from the Webset.\n\nThis will cancel any enrichment process for it.',
      tags: ['Items'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset Item deleted',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebsetItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items',
    describeRoute({
      operationId: 'websets-items-list',
      summary: 'List all Items for a Webset',
      description:
        'Returns a list of Webset Items.\n\nYou can paginate through the Items using the `cursor` parameter.',
      tags: ['Items'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webset Items',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebsetItemResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/preview',
    describeRoute({
      operationId: 'websets-preview',
      summary: 'Preview a webset',
      description:
        'Returns how a search query will be interpreted before you create a Webset, including the detected entity, generated criteria, and suggested enrichments.',
      tags: ['Websets Preview'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Preview of the webset',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewWebsetResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unable to detect entity or criteria from query',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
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
    validator('json', Schema.toStandardSchemaV1(PreviewWebsetParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors',
    describeRoute({
      operationId: 'monitors-list',
      summary: 'List Monitors',
      description: 'Lists all monitors for the Webset.',
      tags: ['Monitors'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of monitors',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMonitorsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          websetId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/monitors',
    describeRoute({
      operationId: 'monitors-create',
      summary: 'Create a Monitor',
      description:
        'Creates a Monitor that searches for new Items for a Webset on a `cron` schedule in the given `timezone`.',
      tags: ['Monitors'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '201': {
          description: 'Monitor created successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateMonitorParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:id',
    describeRoute({
      operationId: 'monitors-get',
      summary: 'Get Monitor',
      description: 'Gets a specific monitor.',
      tags: ['Monitors'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Monitor details',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/monitors/:id',
    describeRoute({
      operationId: 'monitors-delete',
      summary: 'Delete Monitor',
      description: 'Deletes a monitor.',
      tags: ['Monitors'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Monitor deleted successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/monitors/:id',
    describeRoute({
      operationId: 'monitors-update',
      summary: 'Update Monitor',
      description: 'Updates a monitor configuration.',
      tags: ['Monitors'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Monitor updated successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateMonitorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs',
    describeRoute({
      operationId: 'monitors-runs-list',
      summary: 'List Monitor Runs',
      description: 'Lists all runs for the Monitor.',
      tags: ['Monitors Runs'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of monitor runs',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMonitorRunsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs/:id',
    describeRoute({
      operationId: 'monitors-runs-get',
      summary: 'Get Monitor Run',
      description: 'Gets a specific monitor run.',
      tags: ['Monitors Runs'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Monitor run details',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorRunSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/imports',
    describeRoute({
      operationId: 'imports-list',
      summary: 'List Imports',
      description: 'Lists all imports for the Webset.',
      tags: ['Imports'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of imports',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListImportsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/imports',
    describeRoute({
      operationId: 'imports-create',
      summary: 'Create an Import',
      description:
        'Creates an Import for your own data. Upload the file to the returned `uploadUrl` before `uploadValidUntil`, 1 hour after creation. Use an Import to enrich its records, to search within them with `scope`, or to leave them out of searches with `exclude`.',
      tags: ['Imports'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '201': {
          description: 'Import created successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateImportResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateImportParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/imports/:id',
    describeRoute({
      operationId: 'imports-get',
      summary: 'Get Import',
      description: 'Gets a specific import.',
      tags: ['Imports'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Import details',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImportSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/imports/:id',
    describeRoute({
      operationId: 'imports-delete',
      summary: 'Delete Import',
      description: 'Deletes a import.',
      tags: ['Imports'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Import deleted successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImportSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/imports/:id',
    describeRoute({
      operationId: 'imports-update',
      summary: 'Update Import',
      description: 'Updates a import configuration.',
      tags: ['Imports'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Import updated successfully',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImportSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateImportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks',
    describeRoute({
      operationId: 'webhooks-list',
      summary: 'List webhooks',
      description:
        'Returns the active Webhooks for your team.\n\nYou can paginate through the results using the `cursor` parameter.',
      tags: ['Webhooks'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of webhooks',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebhooksResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/webhooks',
    describeRoute({
      operationId: 'webhooks-create',
      summary: 'Create a Webhook',
      description:
        'Creates a Webhook that delivers the selected events to your URL as they occur.\n\nThe response includes the signing `secret` used to verify deliveries; it is only returned on creation.',
      tags: ['Webhooks'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webhook',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-get',
      summary: 'Get a Webhook',
      description:
        'Returns a Webhook by id, including its status, subscribed events, target URL, and metadata. The signing `secret` is not returned.',
      tags: ['Webhooks'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webhook',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '404': {
          description: 'Webhook not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-delete',
      summary: 'Delete a Webhook',
      description:
        'Deletes a Webhook. Its status becomes `inactive`, which stops future webhook deliveries to its URL.',
      tags: ['Webhooks'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webhook',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '404': {
          description: 'Webhook not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-update',
      summary: 'Update a Webhook',
      description:
        'Updates the target URL, subscribed events, or metadata of a Webhook. Omitted fields are left unchanged.',
      tags: ['Webhooks'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'Webhook',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '404': {
          description: 'Webhook not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks/:id/attempts',
    describeRoute({
      operationId: 'webhooks-attempts-list',
      summary: 'List webhook attempts',
      description: 'List all attempts made by a Webhook ordered in descending order.',
      tags: ['Webhooks Attempts'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of webhook attempts',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebhookAttemptsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          eventType: Schema.optionalKey(EventTypeSchema),
          successful: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/events',
    describeRoute({
      operationId: 'events-list',
      summary: 'List all Events',
      description:
        'List all events that have occurred in the system.\n\nYou can paginate through the results using the `cursor` parameter.',
      tags: ['Events'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: 'List of events',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEventsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'webset.created',
                    'webset.deleted',
                    'webset.paused',
                    'webset.idle',
                    'webset.search.created',
                    'webset.search.canceled',
                    'webset.search.completed',
                    'webset.search.updated',
                    'import.created',
                    'import.completed',
                    'webset.item.created',
                    'webset.item.enriched',
                    'monitor.created',
                    'monitor.updated',
                    'monitor.deleted',
                    'monitor.run.created',
                    'monitor.run.completed',
                    'webset.export.created',
                    'webset.export.completed',
                  ]),
                ),
              ),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/events/:id',
    describeRoute({
      operationId: 'events-get',
      summary: 'Get an Event',
      description:
        'Get a single Event by id.\n\nYou can subscribe to Events by creating a Webhook.',
      tags: ['Events'],
      security: [{ apiKey: [] }, { bearer: [] }],
      responses: {
        '200': {
          description: '',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        '404': {
          description: 'Event not found',
          headers: {
            'X-Request-Id': {
              schema: { type: 'string' },
              description: 'Unique identifier for the request.',
              required: true,
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
