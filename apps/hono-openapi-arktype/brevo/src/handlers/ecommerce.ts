import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  results: type(ConversionSourceMetricsSchema)
                    .array()
                    .describe('List of conversion attribution metrics'),
                  totals: type({
                    averageBasket: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    ordersCount: 'number',
                    revenue: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                  }).describe('Attribution list aggregated totals'),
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ConversionSourceMetricsSchema).and(type({ newCustomersCount: 'number' })),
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  products: type(
                    type({
                      id: 'string',
                      'imageUrl?': 'string',
                      'name?': 'string',
                      'ordersCount?': 'number.integer',
                      'price?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'revenue?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'sku?': 'string',
                      'url?': 'string',
                    }),
                  )
                    .array()
                    .describe('List of attributed products'),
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
      type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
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
                type({ code: type('string').describe('ISO 4217 compliant display currency code') }),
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
                type({ code: type('string').describe('ISO 4217 compliant display currency code') }),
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
      type({ code: type('string').describe('ISO 4217 compliant display currency code') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
