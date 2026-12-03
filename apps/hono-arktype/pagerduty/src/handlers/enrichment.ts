import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the integration.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('An optional description of the integration.'),
        cmdb_tables: type(type(ServiceNowTableInputSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables',
    sValidator('param', type({ integration_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', type({ integration_id: 'string', table_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ cmdb_table: ServiceNowTableInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id',
    sValidator('param', type({ integration_id: 'string', table_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/enable',
    sValidator('param', type({ integration_id: 'string', table_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/:integration_id/tables/:table_id/test',
    sValidator('param', type({ integration_id: 'string', table_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/integrations/servicenow/credentials',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ credentials: ServiceNowCredentialsInputSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', type({ credentials_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', type({ credentials_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ credentials: ServiceNowCredentialsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/integrations/servicenow/credentials/:credentials_id',
    sValidator('param', type({ credentials_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/query',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        schema_id: type('string.uuid').describe('The ID of the enrichment schema to query.'),
        query: type(
          type(
            type({
              field: type('string').describe('The query field name.'),
              value: type('string').describe('The value to match for this field.'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/enrichment/schemas', sValidator('header', type({ accept: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/enrichment/schemas',
    sValidator('query', type({ 'filename?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'integration_type?': type("'CSV'").describe(
          'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Display name of the enrichment schema.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Description of this set of enrichment data.'),
        fields: type(
          type(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'The name of the field. Must be unique within the schema (case-insensitive).',
                ),
              type: type("'query' | 'enriched'").describe(
                'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
              ),
            }),
          ).array(),
        )
          .and(type('2 <= unknown[] <= 25'))
          .describe(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        file: type('File').describe(
          'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id',
    sValidator('param', type({ schema_id: 'string.uuid' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/schemas/:schema_id',
    sValidator('param', type({ schema_id: 'string.uuid' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        schema: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the enrichment schema.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Description of this set of enrichment data.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id',
    sValidator('param', type({ schema_id: 'string.uuid' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/schemas/:schema_id/records',
    sValidator('param', type({ schema_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/schemas/:schema_id/records',
    sValidator('param', type({ schema_id: 'string.uuid' })),
    sValidator('query', type({ 'filename?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'form',
      type({ file: type('File').describe('The CSV file to upload (max 10 MB).') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/schemas/:schema_id/records/:record_id',
    sValidator('param', type({ schema_id: 'string.uuid', record_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'privileges'[]"),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/default',
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/default',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ 'default?': type(EventEnrichmentReferenceSchema).or('null') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'privileges'[]"),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ event_enrichment: EventEnrichmentSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'association_type?': "'service' | 'event_orchestration'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ associations: type(EventEnrichmentAssociationSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enrichment/event_enrichments/:id/associations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ associations: type(EventEnrichmentAssociationSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enrichment/event_enrichments/:id/rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
    (c) => { throw new Error('Not implemented') },
  )
