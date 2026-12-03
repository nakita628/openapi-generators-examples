import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, ConversionSourceMetricsSchema, ErrorModelResponse } from '../components'

export const ecommerceHandler = new Hono()
  .post(
    '/ecommerce/activate',
    describeRoute({
      description: 'Getting access to Brevo eCommerce.',
      responses: {
        '200': { description: 'eCommerce activation is in process, please wait for 5 minutes.' },
        '401': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Activate the eCommerce app',
      tags: ['Ecommerce'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  results: z.array(ConversionSourceMetricsSchema).meta({
                    description: 'List of conversion attribution metrics',
                    examples: [
                      [
                        {
                          averageBasket: 3,
                          conversionSource: 'email_campaign',
                          id: 'sale01',
                          ordersCount: 300,
                          revenue: 900,
                        },
                        {
                          averageBasket: 4,
                          conversionSource: 'email_campaign',
                          id: 'sale02',
                          ordersCount: 200,
                          revenue: 800,
                        },
                      ],
                    ],
                  }),
                  totals: z
                    .object({
                      averageBasket: z.float32(),
                      ordersCount: z.number(),
                      revenue: z.float32(),
                    })
                    .meta({
                      description: 'Attribution list aggregated totals',
                      examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
                    }),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get attribution metrics for one or more Brevo campaigns or workflows',
      description:
        'Retrieve aggregated ecommerce attribution metrics for one or more Brevo email campaigns, SMS campaigns, or automation workflows. You can optionally filter by a date range using `periodFrom` and `periodTo` in RFC3339 format. The response includes per-source metrics (orders count, revenue, and average basket) as well as aggregated totals across all requested sources.',
      tags: ['Ecommerce'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ConversionSourceMetricsSchema,
                  z.object({ newCustomersCount: z.number() }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get detailed attribution metrics for a single Brevo campaign or workflow',
      description:
        'Retrieve detailed attribution metrics for a single Brevo campaign or automation workflow, identified by its conversion source type and ID. The response includes orders count, revenue, average basket value, and the number of new customers attributed to that specific campaign or workflow.',
      tags: ['Ecommerce'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  products: z
                    .array(
                      z.object({
                        id: z.string().meta({ examples: ['1'] }),
                        imageUrl: z
                          .string()
                          .meta({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ examples: ['Milky Way Galaxy'] })
                          .exactOptional(),
                        ordersCount: z
                          .int()
                          .meta({ examples: [200] })
                          .exactOptional(),
                        price: z
                          .float32()
                          .meta({ examples: [1000] })
                          .exactOptional(),
                        revenue: z
                          .float32()
                          .meta({ examples: [999.99] })
                          .exactOptional(),
                        sku: z
                          .string()
                          .meta({ examples: ['sku-1'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({
                            examples: ['https://mydomain.com/products/alpina-panoma-classic'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of attributed products' }),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get attributed product sales for a single Brevo campaign or workflow',
      description:
        'Retrieve the list of products whose sales have been attributed to a specific Brevo campaign or automation workflow. Each product entry includes its ID, name, SKU, image URL, product URL, price, revenue, and orders count. The conversion source type must be one of `email_campaign`, `sms_campaign`, `automation_workflow_email`, or `automation_workflow_sms`.',
      tags: ['Ecommerce'],
    }),
    validator(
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
    '/ecommerce/config/displayCurrency',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .string()
                    .meta({
                      description: 'ISO 4217 compliant display currency code',
                      examples: ['EUR'],
                    }),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Permission denied. eCommerce is not activated.',
        },
      },
      summary: 'Get the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Retrieve the ISO 4217 display currency code currently configured for your Brevo ecommerce account. This currency is used to display monetary values across the ecommerce dashboard and reports. Returns a `403` error if ecommerce is not activated on the account.',
      tags: ['Ecommerce'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ecommerce/config/displayCurrency',
    describeRoute({
      operationId: 'setConfigDisplayCurrency',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .string()
                    .meta({
                      description: 'ISO 4217 compliant display currency code',
                      examples: ['EUR'],
                    }),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Permission denied. eCommerce is not activated.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Invalid ISO 4217 currency code.',
        },
      },
      summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      z.object({
        code: z
          .string()
          .meta({ description: 'ISO 4217 compliant display currency code', examples: ['EUR'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
