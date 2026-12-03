import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ecommerceHandler = new Hono()
  .post('/ecommerce/activate', (c) => { throw new Error('Not implemented') })
  .get(
    '/ecommerce/attribution/metrics',
    tbValidator(
      'query',
      Type.Object({
        periodFrom: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-01-02T00:00:00Z'] }),
        ),
        periodTo: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-01-03T00:00:00Z'] }),
        ),
        'emailCampaignId[]': Type.Optional(Type.Array(Type.String({ examples: ['sale'] }))),
        'smsCampaignId[]': Type.Optional(Type.Array(Type.String())),
        'automationWorkflowEmailId[]': Type.Optional(Type.Array(Type.String())),
        'automationWorkflowSmsId[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    tbValidator(
      'param',
      Type.Object({
        conversionSource: Type.Union([
          Type.Literal('email_campaign'),
          Type.Literal('sms_campaign'),
          Type.Literal('automation_workflow_email'),
          Type.Literal('automation_workflow_sms'),
        ]),
        conversionSourceId: Type.String({ examples: ['sale'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    tbValidator(
      'param',
      Type.Object({
        conversionSource: Type.Union([
          Type.Literal('email_campaign'),
          Type.Literal('sms_campaign'),
          Type.Literal('automation_workflow_email'),
          Type.Literal('automation_workflow_sms'),
        ]),
        conversionSourceId: Type.String({ examples: ['sale'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ecommerce/config/displayCurrency', (c) => { throw new Error('Not implemented') })
  .post(
    '/ecommerce/config/displayCurrency',
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({
          description: 'ISO 4217 compliant display currency code',
          examples: ['EUR'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
