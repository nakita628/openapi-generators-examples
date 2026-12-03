import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(100).meta({ description: 'The name of the integration.' }),
        description: z
          .string()
          .max(500)
          .meta({ description: 'An optional description of the integration.' })
          .exactOptional(),
        cmdb_tables: z
          .array(ServiceNowTableInputSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables',
    sValidator('param', z.object({ integration_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', z.object({ integration_id: z.string(), table_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', z.object({ integration_id: z.string(), table_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/enable',
    sValidator('param', z.object({ integration_id: z.string(), table_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/test',
    sValidator('param', z.object({ integration_id: z.string(), table_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/credentials',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ credentials: ServiceNowCredentialsInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', z.object({ credentials_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', z.object({ credentials_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ credentials: ServiceNowCredentialsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', z.object({ credentials_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/query',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        schema_id: z.uuid().meta({ description: 'The ID of the enrichment schema to query.' }),
        query: z
          .array(
            z.object({
              field: z.string().meta({ description: 'The query field name.' }),
              value: z.string().meta({ description: 'The value to match for this field.' }),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas',
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/schemas',
    sValidator('query', z.object({ filename: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        integration_type: z
          .literal('CSV')
          .meta({
            description:
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
          })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Display name of the enrichment schema.' }),
        description: z
          .string()
          .max(2048)
          .meta({ description: 'Description of this set of enrichment data.' })
          .exactOptional(),
        fields: z
          .array(
            z.object({
              name: z
                .string()
                .max(256)
                .meta({
                  description:
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                }),
              type: z
                .enum(['query', 'enriched'])
                .meta({
                  description:
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                }),
            }),
          )
          .min(2)
          .max(25)
          .meta({
            description:
              'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id',
    sValidator('param', z.object({ schema_id: z.uuid() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/schemas/:schema_id',
    sValidator('param', z.object({ schema_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        schema: z.object({
          name: z
            .string()
            .max(50)
            .meta({ description: 'Display name of the enrichment schema.' })
            .exactOptional(),
          description: z
            .string()
            .max(2048)
            .meta({ description: 'Description of this set of enrichment data.' })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id',
    sValidator('param', z.object({ schema_id: z.uuid() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id/records',
    sValidator('param', z.object({ schema_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/schemas/:schema_id/records',
    sValidator('param', z.object({ schema_id: z.uuid() })),
    sValidator('query', z.object({ filename: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'The CSV file to upload (max 10 MB).' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id/records/:record_id',
    sValidator('param', z.object({ schema_id: z.uuid(), record_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('privileges')),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/default',
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/default',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ default: EventEnrichmentReferenceSchema.nullable().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('privileges')),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        association_type: z.enum(['service', 'event_orchestration']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ associations: z.array(EventEnrichmentAssociationSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ associations: z.array(EventEnrichmentAssociationSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
    (c) => { throw new Error('Not implemented') },
  )
