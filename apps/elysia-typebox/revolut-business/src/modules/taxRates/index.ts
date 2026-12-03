import { Elysia, t } from 'elysia'
import {
  AccountingTaxRateSchema,
  CreateTaxRateRequestSchema,
  ErrorWithIdSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  TaxRateResponseSchema,
  UpdateTaxRateRequestSchema,
} from '../../components/schemas'
import { TaxRatesModel } from './model'

export const taxRates = new Elysia()
  .model({
    AccountingTaxRate: AccountingTaxRateSchema,
    CreateTaxRateRequest: CreateTaxRateRequestSchema,
    ErrorWithId: ErrorWithIdSchema,
    PageToken: PageTokenSchema,
    ResourceCreatedResponse: ResourceCreatedResponseSchema,
    TaxRateResponse: TaxRateResponseSchema,
    UpdateTaxRateRequest: UpdateTaxRateRequestSchema,
  })
  .get('/tax-rates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TaxRatesModel.getTaxRatesQuery,
    headers: TaxRatesModel.getTaxRatesHeaders,
    response: {
      200: TaxRatesModel.getTaxRatesResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Tax rates'],
      summary: 'Retrieve a list of tax rates',
      description:
        "Get available tax rates based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 tax rates per request. \nThe default page size is 100.\n:::\n\nThe tax rates are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of tax rates returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getTaxRates',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/tax-rates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TaxRatesModel.createTaxRateHeaders,
    body: 'CreateTaxRateRequest',
    response: {
      201: 'ResourceCreatedResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Tax rates'],
      summary: 'Create a new tax rate',
      description:
        'Add a new tax rate to the list of tax rates that can be applied to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createTaxRate',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/tax-rates/:tax_rate_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TaxRatesModel.getTaxRateParams,
    headers: TaxRatesModel.getTaxRateHeaders,
    response: {
      200: 'TaxRateResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Tax rates'],
      summary: 'Retrieve tax rate details',
      description:
        'Get the details of a specific tax rate based on the tax rate ID.\n\nThe details include the tax rate name and percentage, as well as when the tax rate was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getTaxRate',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/tax-rates/:tax_rate_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TaxRatesModel.deleteTaxRateParams,
    headers: TaxRatesModel.deleteTaxRateHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Tax rates'],
      summary: 'Delete a tax rate',
      description:
        "Delete a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nOnce the tax rate is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this tax rate that have not been completed will be marked as invalid, and you'll need to update them to use a different tax rate.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deleteTaxRate',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/tax-rates/:tax_rate_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TaxRatesModel.updateTaxRateParams,
    headers: TaxRatesModel.updateTaxRateHeaders,
    body: 'UpdateTaxRateRequest',
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Tax rates'],
      summary: 'Update tax rate settings',
      description:
        'Update settings for a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateTaxRate',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
