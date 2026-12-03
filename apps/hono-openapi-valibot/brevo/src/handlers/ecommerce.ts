import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  results: v.pipe(
                    v.array(ConversionSourceMetricsSchema),
                    v.description('List of conversion attribution metrics'),
                    v.metadata({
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
                  ),
                  totals: v.pipe(
                    v.object({
                      averageBasket: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      ordersCount: v.number(),
                      revenue: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                    v.description('Attribution list aggregated totals'),
                    v.metadata({
                      examples: [{ averageBasket: 3.4, ordersCount: 500, revenue: 1700 }],
                    }),
                  ),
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ConversionSourceMetricsSchema,
                  v.object({ newCustomersCount: v.number() }),
                ]),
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  products: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                        imageUrl: v.optional(
                          v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                            }),
                          ),
                        ),
                        name: v.optional(
                          v.pipe(v.string(), v.metadata({ examples: ['Milky Way Galaxy'] })),
                        ),
                        ordersCount: v.optional(
                          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
                        ),
                        price: v.optional(
                          v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.metadata({ examples: [1000] }),
                          ),
                        ),
                        revenue: v.optional(
                          v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.metadata({ examples: [999.99] }),
                          ),
                        ),
                        sku: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sku-1'] }))),
                        url: v.optional(
                          v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['https://mydomain.com/products/alpina-panoma-classic'],
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('List of attributed products'),
                  ),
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
    '/ecommerce/config/displayCurrency',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.description('ISO 4217 compliant display currency code'),
                    v.metadata({ examples: ['EUR'] }),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.description('ISO 4217 compliant display currency code'),
                    v.metadata({ examples: ['EUR'] }),
                  ),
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
