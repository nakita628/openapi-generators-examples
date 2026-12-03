import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/targets/', sValidator('json', TargetSchema), (c) => { throw new Error('Not implemented') })
  .post('/targets/activate/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .get('/targets/all/average_fix_time/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_pie/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/needs_attention_top/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/risk_trend/', (c) => { throw new Error('Not implemented') })
  .get(
    '/targets/all/scans/',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .exactOptional(),
        status: ScanStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    sValidator(
      'query',
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/all/severity_trend/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/top_vulns/', (c) => { throw new Error('Not implemented') })
  .post('/targets/archive/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .post('/targets/archived/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .get('/targets/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/targets/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/targets/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/targets/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/assets/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', z.object({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/events/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        scan: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        severity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(10), z.literal(20), z.literal(30)]),
          )
          .meta({
            description:
              'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
          })
          .exactOptional(),
        state: FindingStateSchema.exactOptional(),
        assignee: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', FindingBulkIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', FindingBulkRetestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', FindingBulkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/report/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/keys/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/risk_trend/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scan_now/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'json',
      z.object({
        scan_profile: z
          .enum(['safe', 'normal', 'full', 'lightning'])
          .meta({ description: "Override the target's `scan_profile`.\n" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .exactOptional(),
        status: ScanStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/dates/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        date: z.iso.date(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'json',
      z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator(
      'json',
      z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator(
      'json',
      z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/severity_trend/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/site/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/site/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/site/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/site/verify/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', z.object({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/top_vulns/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/',
    sValidator('param', z.object({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/webhooks/',
    sValidator('param', z.object({ target_id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', z.object({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
