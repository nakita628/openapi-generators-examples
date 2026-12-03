import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  APIKeySchema,
  AssetSchema,
  FindingBulkIdsSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingUpdateSchema,
  JiraFindingSchema,
  JiraScopeSchema,
  SiteSchema,
  SlackSchema,
  TargetSchema,
  WebhookSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  IdSchema,
  RecurrenceSchema,
  ScanDateTimeSchema,
  ScanStatusSchema,
  TargetIdsSchema,
  VerificationTypeSchema,
} from '../components'

export const targetsHandler = new Hono()
  .get(
    '/targets/',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/targets/', tbValidator('json', TargetSchema), (c) => { throw new Error('Not implemented') })
  .post('/targets/activate/', tbValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .get('/targets/all/average_fix_time/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_pie/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_top/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/risk_trend/', (c) => { throw new Error('Not implemented') })
  .get(
    '/targets/all/scans/',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
        started: Type.Optional(Type.Array(Type.String({ format: 'date' }))),
        status: Type.Optional(ScanStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/all/severity_trend/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/top_vulns/', (c) => { throw new Error('Not implemented') })
  .post('/targets/archive/', tbValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .post('/targets/archived/', tbValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .get('/targets/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/targets/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/targets/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/targets/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/assets/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', Type.Object({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        scan: Type.Optional(Type.Array(Type.String())),
        severity: Type.Optional(FindingSeveritySchema),
        state: Type.Optional(FindingStateSchema),
        assignee: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', FindingBulkIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', FindingBulkRetestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', FindingBulkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/report/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/keys/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/risk_trend/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scan_now/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({
        scan_profile: Type.Optional(
          Type.Union(
            [
              Type.Literal('safe'),
              Type.Literal('normal'),
              Type.Literal('full'),
              Type.Literal('lightning'),
            ],
            { description: "Override the target's `scan_profile`.\n" },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
        started: Type.Optional(Type.Array(Type.String({ format: 'date' }))),
        status: Type.Optional(ScanStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/dates/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        date: Type.String({ format: 'date' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({ date_time: ScanDateTimeSchema, recurrence: Type.Optional(RecurrenceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/severity_trend/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/site/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/site/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/site/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/site/verify/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', Type.Object({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/top_vulns/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/webhooks/',
    tbValidator('param', Type.Object({ target_id: IdSchema })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    tbValidator('param', Type.Object({ target_id: IdSchema, id: IdSchema })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
