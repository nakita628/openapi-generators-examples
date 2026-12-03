import { Elysia, t } from 'elysia'
import { ConversionSourceMetricsSchema, ErrorModelSchema } from '../../components/schemas'
import { EcommerceModel } from './model'

export const ecommerce = new Elysia()
  .model({ ConversionSourceMetrics: ConversionSourceMetricsSchema, ErrorModel: ErrorModelSchema })
  .post('/ecommerce/activate', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: EcommerceModel.postEcommerceActivateResponse401,
      404: EcommerceModel.postEcommerceActivateResponse404,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Activate the eCommerce app',
      description: 'Getting access to Brevo eCommerce.',
      operationId: 'postEcommerceActivate',
    },
  })
  .get('/ecommerce/attribution/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: EcommerceModel.getEcommerceAttributionMetricsQuery,
    response: {
      200: EcommerceModel.getEcommerceAttributionMetricsResponse200,
      400: EcommerceModel.getEcommerceAttributionMetricsResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Get attribution metrics for one or more Brevo campaigns or workflows',
      description:
        'Retrieve aggregated ecommerce attribution metrics for one or more Brevo email campaigns, SMS campaigns, or automation workflows. You can optionally filter by a date range using `periodFrom` and `periodTo` in RFC3339 format. The response includes per-source metrics (orders count, revenue, and average basket) as well as aggregated totals across all requested sources.',
      operationId: 'getEcommerceAttributionMetrics',
    },
  })
  .get('/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      EcommerceModel.getEcommerceAttributionMetricsByConversionSourceByConversionSourceIdParams,
    response: {
      200: EcommerceModel.getEcommerceAttributionMetricsByConversionSourceByConversionSourceIdResponse200,
      400: EcommerceModel.getEcommerceAttributionMetricsByConversionSourceByConversionSourceIdResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Get detailed attribution metrics for a single Brevo campaign or workflow',
      description:
        'Retrieve detailed attribution metrics for a single Brevo campaign or automation workflow, identified by its conversion source type and ID. The response includes orders count, revenue, average basket value, and the number of new customers attributed to that specific campaign or workflow.',
      operationId: 'getEcommerceAttributionMetricsByConversionSourceByConversionSourceId',
    },
  })
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        EcommerceModel.getEcommerceAttributionProductsByConversionSourceByConversionSourceIdParams,
      response: {
        200: EcommerceModel.getEcommerceAttributionProductsByConversionSourceByConversionSourceIdResponse200,
        400: EcommerceModel.getEcommerceAttributionProductsByConversionSourceByConversionSourceIdResponse400,
      },
      detail: {
        tags: ['Ecommerce'],
        summary: 'Get attributed product sales for a single Brevo campaign or workflow',
        description:
          'Retrieve the list of products whose sales have been attributed to a specific Brevo campaign or automation workflow. Each product entry includes its ID, name, SKU, image URL, product URL, price, revenue, and orders count. The conversion source type must be one of `email_campaign`, `sms_campaign`, `automation_workflow_email`, or `automation_workflow_sms`.',
        operationId: 'getEcommerceAttributionProductsByConversionSourceByConversionSourceId',
      },
    },
  )
  .get('/ecommerce/config/displayCurrency', () => { throw new Error('Not implemented') }, {
    response: {
      200: EcommerceModel.getEcommerceConfigDisplayCurrencyResponse200,
      400: EcommerceModel.getEcommerceConfigDisplayCurrencyResponse400,
      401: EcommerceModel.getEcommerceConfigDisplayCurrencyResponse401,
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Get the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Retrieve the ISO 4217 display currency code currently configured for your Brevo ecommerce account. This currency is used to display monetary values across the ecommerce dashboard and reports. Returns a `403` error if ecommerce is not activated on the account.',
      operationId: 'getEcommerceConfigDisplayCurrency',
    },
  })
  .post('/ecommerce/config/displayCurrency', ({ body }) => { throw new Error('Not implemented') }, {
    body: EcommerceModel.setConfigDisplayCurrencyBody,
    response: {
      200: EcommerceModel.setConfigDisplayCurrencyResponse200,
      400: EcommerceModel.setConfigDisplayCurrencyResponse400,
      401: EcommerceModel.setConfigDisplayCurrencyResponse401,
      403: 'ErrorModel',
      422: 'ErrorModel',
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Set the ISO 4217 compliant display currency code for your Brevo account',
      description:
        'Set or update the ISO 4217 display currency code for your Brevo ecommerce account. This currency determines how monetary values are displayed in the ecommerce dashboard and reports. The provided currency code must be a valid ISO 4217 code; invalid codes result in a `422` error. Returns a `403` error if ecommerce is not activated on the account.',
      operationId: 'setConfigDisplayCurrency',
    },
  })
