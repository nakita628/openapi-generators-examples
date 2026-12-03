import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ecommerceHandler = new Hono()
  .post('/ecommerce/activate', (c) => { throw new Error('Not implemented') })
  .get(
    '/ecommerce/attribution/metrics',
    sValidator(
      'query',
      type({
        'periodFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'periodTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emailCampaignId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'smsCampaignId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'automationWorkflowEmailId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'automationWorkflowSmsId[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ecommerce/config/displayCurrency', (c) => { throw new Error('Not implemented') })
  .post(
    '/ecommerce/config/displayCurrency',
    sValidator(
      'json',
      type({ code: type('string').describe('ISO 4217 compliant display currency code') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
