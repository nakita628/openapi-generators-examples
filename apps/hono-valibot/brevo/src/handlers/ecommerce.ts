import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ecommerceHandler = new Hono()
  .post('/ecommerce/activate', (c) => { throw new Error('Not implemented') })
  .get(
    '/ecommerce/attribution/metrics',
    sValidator(
      'query',
      v.partial(
        v.object({
          periodFrom: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['sale'] }))),
          ),
          'smsCampaignId[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'automationWorkflowEmailId[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'automationWorkflowSmsId[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      v.object({
        conversionSource: v.picklist([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      v.object({
        conversionSource: v.picklist([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: v.pipe(v.string(), v.metadata({ examples: ['sale'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ecommerce/config/displayCurrency', (c) => { throw new Error('Not implemented') })
  .post(
    '/ecommerce/config/displayCurrency',
    sValidator(
      'json',
      v.object({
        code: v.pipe(
          v.string(),
          v.description('ISO 4217 compliant display currency code'),
          v.metadata({ examples: ['EUR'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
