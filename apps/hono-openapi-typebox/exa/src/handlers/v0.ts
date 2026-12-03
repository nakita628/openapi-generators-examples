import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetsTeamInfoSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ListWebsetsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String({ minLength: 2, maxLength: 50 })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebsetSchema)) } },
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
    validator('json', toStandardSchemaV1(CreateWebsetParametersSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetWebsetResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('items'))) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebsetSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateWebsetRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebsetSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebsetSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webset: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateWebsetSearchParametersSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetEnrichmentSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webset: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateEnrichmentParametersSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetEnrichmentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetEnrichmentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateEnrichmentParametersSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetEnrichmentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebsetItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webset: Type.String(), id: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(ListWebsetItemResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webset: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sourceId: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(PreviewWebsetResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PreviewWebsetParametersSchema)),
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
              schema: resolver(toStandardSchemaV1(ListMonitorsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          websetId: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MonitorSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateMonitorParametersSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MonitorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MonitorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MonitorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateMonitorSchema)),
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
              schema: resolver(toStandardSchemaV1(ListMonitorRunsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ monitor: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorRunSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitor: Type.String(), id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ListImportsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(CreateImportResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateImportParametersSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImportSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImportSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ImportSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateImportSchema)),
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
              schema: resolver(toStandardSchemaV1(ListWebhooksResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateWebhookParametersSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateWebhookParametersSchema)),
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
              schema: resolver(toStandardSchemaV1(ListWebhookAttemptsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          eventType: Type.Optional(EventTypeSchema),
          successful: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
            'application/json': { schema: resolver(toStandardSchemaV1(ListEventsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('webset.created'),
                Type.Literal('webset.deleted'),
                Type.Literal('webset.paused'),
                Type.Literal('webset.idle'),
                Type.Literal('webset.search.created'),
                Type.Literal('webset.search.canceled'),
                Type.Literal('webset.search.completed'),
                Type.Literal('webset.search.updated'),
                Type.Literal('import.created'),
                Type.Literal('import.completed'),
                Type.Literal('webset.item.created'),
                Type.Literal('webset.item.enriched'),
                Type.Literal('monitor.created'),
                Type.Literal('monitor.updated'),
                Type.Literal('monitor.deleted'),
                Type.Literal('monitor.run.created'),
                Type.Literal('monitor.run.completed'),
                Type.Literal('webset.export.created'),
                Type.Literal('webset.export.completed'),
              ]),
            ),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
