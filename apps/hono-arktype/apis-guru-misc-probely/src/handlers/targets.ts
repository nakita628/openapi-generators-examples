import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
        'started?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        ),
        'status?': ScanStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    sValidator(
      'query',
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/all/severity_trend/', (c) => { throw new Error('Not implemented') })
  .get('/targets/all/top_vulns/', (c) => { throw new Error('Not implemented') })
  .post('/targets/archive/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .post('/targets/archived/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .get('/targets/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/targets/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/targets/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/targets/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/assets/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/assets/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', type({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/:target_id/events/', sValidator('param', type({ target_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/targets/:target_id/events/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'scan?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'severity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('10 | 20 | 30')
          .describe(
            'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
          ),
        'state?': FindingStateSchema,
        'assignee?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', FindingBulkIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', FindingBulkRetestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', FindingBulkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/report/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', FindingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', JiraFindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', JiraScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', SlackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/keys/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/keys/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/risk_trend/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scan_now/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'json',
      type({
        'scan_profile?': type("'safe' | 'normal' | 'full' | 'lightning'").describe(
          "Override the target's `scan_profile`.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
        'started?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        ),
        'status?': ScanStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/dates/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', type({ date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator(
      'query',
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', type({ date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', type({ date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/severity_trend/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/targets/:target_id/site/', sValidator('param', type({ target_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/targets/:target_id/site/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/site/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/site/verify/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', type({ type: VerificationTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/top_vulns/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/',
    sValidator('param', type({ target_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/targets/:target_id/webhooks/',
    sValidator('param', type({ target_id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    sValidator('param', type({ target_id: IdSchema, id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
