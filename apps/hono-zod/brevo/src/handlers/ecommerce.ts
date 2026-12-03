import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ecommerceHandler = new Hono()
  .post('/ecommerce/activate', (c) => { throw new Error('Not implemented') })
  .get(
    '/ecommerce/attribution/metrics',
    sValidator(
      'query',
      z.object({
        periodFrom: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-01-02T00:00:00Z'] })
          .exactOptional(),
        periodTo: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-01-03T00:00:00Z'] })
          .exactOptional(),
        'emailCampaignId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['sale'] })),
          )
          .exactOptional(),
        'smsCampaignId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'automationWorkflowEmailId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'automationWorkflowSmsId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      z.object({
        conversionSource: z.enum([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: z.string().meta({ examples: ['sale'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      z.object({
        conversionSource: z.enum([
          'email_campaign',
          'sms_campaign',
          'automation_workflow_email',
          'automation_workflow_sms',
        ]),
        conversionSourceId: z.string().meta({ examples: ['sale'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ecommerce/config/displayCurrency', (c) => { throw new Error('Not implemented') })
  .post(
    '/ecommerce/config/displayCurrency',
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
