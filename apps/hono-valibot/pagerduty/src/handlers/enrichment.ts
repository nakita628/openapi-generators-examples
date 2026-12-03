import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ServiceNowTableInputSchema,
  ServiceNowCredentialsSchema,
  ServiceNowCredentialsInputSchema,
  EventEnrichmentSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
} from '../components'

export const enrichmentHandler = new Hono()
  .get(
    '/enrichment/integrations/servicenow',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the integration.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('An optional description of the integration.'),
          ),
        ),
        cmdb_tables: v.pipe(
          v.pipe(v.array(ServiceNowTableInputSchema), v.minLength(1), v.maxLength(8)),
          v.description(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables',
    sValidator('param', v.object({ integration_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', v.object({ integration_id: v.string(), table_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', v.object({ integration_id: v.string(), table_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/enable',
    sValidator('param', v.object({ integration_id: v.string(), table_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/test',
    sValidator('param', v.object({ integration_id: v.string(), table_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/credentials',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ credentials: ServiceNowCredentialsInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', v.object({ credentials_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', v.object({ credentials_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ credentials: ServiceNowCredentialsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', v.object({ credentials_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/query',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        schema_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the enrichment schema to query.'),
        ),
        query: v.pipe(
          v.pipe(
            v.array(
              v.object({
                field: v.pipe(v.string(), v.description('The query field name.')),
                value: v.pipe(v.string(), v.description('The value to match for this field.')),
              }),
            ),
            v.minLength(1),
            v.maxLength(3),
          ),
          v.description(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/schemas',
    sValidator('query', v.partial(v.object({ filename: v.string() }))),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        integration_type: v.optional(
          v.pipe(
            v.literal('CSV'),
            v.description(
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Display name of the enrichment schema.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Description of this set of enrichment data.'),
          ),
        ),
        fields: v.pipe(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                  ),
                ),
                type: v.pipe(
                  v.picklist(['query', 'enriched']),
                  v.description(
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                  ),
                ),
              }),
            ),
            v.minLength(2),
            v.maxLength(25),
          ),
          v.description(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/schemas/:schema_id',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        schema: v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Display name of the enrichment schema.'),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description('Description of this set of enrichment data.'),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id/records',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/schemas/:schema_id/records',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ filename: v.string() }))),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The CSV file to upload (max 10 MB).')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id/records/:record_id',
    sValidator(
      'param',
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        record_id: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'include[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('privileges')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/default',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/default',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ default: v.nullable(EventEnrichmentReferenceSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'include[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('privileges')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          association_type: v.picklist(['service', 'event_orchestration']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ associations: v.array(EventEnrichmentAssociationSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ associations: v.array(EventEnrichmentAssociationSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
    (c) => { throw new Error('Not implemented') },
  )
