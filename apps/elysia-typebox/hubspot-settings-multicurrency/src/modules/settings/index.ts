import { Elysia, t } from 'elysia'
import {
  BatchInputExchangeRateCreateRequestSchema,
  BatchInputExchangeRateUpdateRequestSchema,
  BatchInputPublicObjectIdSchema,
  BatchResponseExchangeRateSchema,
  BatchResponseExchangeRateWithErrorsSchema,
  CentralExchangeRatesInformationSchema,
  CollectionResponseCurrencyCodeInfoNoPagingSchema,
  CollectionResponseExchangeRateForwardPagingSchema,
  CollectionResponseExchangeRateNoPagingSchema,
  CompanyCurrencySchema,
  CompanyCurrencyUpdateRequestSchema,
  CurrencyCodeInfoSchema,
  CurrencyCreateRequestSchema,
  CurrencyPairUpdateSchema,
  ErrorDetailSchema,
  ExchangeRateSchema,
  ExchangeRateCreateRequestSchema,
  ExchangeRateMultiplierSchema,
  ExchangeRateUpdateRequestSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicObjectIdSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    BatchInputExchangeRateCreateRequest: BatchInputExchangeRateCreateRequestSchema,
    BatchInputExchangeRateUpdateRequest: BatchInputExchangeRateUpdateRequestSchema,
    BatchInputPublicObjectId: BatchInputPublicObjectIdSchema,
    BatchResponseExchangeRate: BatchResponseExchangeRateSchema,
    BatchResponseExchangeRateWithErrors: BatchResponseExchangeRateWithErrorsSchema,
    CentralExchangeRatesInformation: CentralExchangeRatesInformationSchema,
    CollectionResponseCurrencyCodeInfoNoPaging: CollectionResponseCurrencyCodeInfoNoPagingSchema,
    CollectionResponseExchangeRateForwardPaging: CollectionResponseExchangeRateForwardPagingSchema,
    CollectionResponseExchangeRateNoPaging: CollectionResponseExchangeRateNoPagingSchema,
    CompanyCurrency: CompanyCurrencySchema,
    CompanyCurrencyUpdateRequest: CompanyCurrencyUpdateRequestSchema,
    CurrencyCodeInfo: CurrencyCodeInfoSchema,
    CurrencyCreateRequest: CurrencyCreateRequestSchema,
    CurrencyPairUpdate: CurrencyPairUpdateSchema,
    ErrorDetail: ErrorDetailSchema,
    ExchangeRate: ExchangeRateSchema,
    ExchangeRateCreateRequest: ExchangeRateCreateRequestSchema,
    ExchangeRateMultiplier: ExchangeRateMultiplierSchema,
    ExchangeRateUpdateRequest: ExchangeRateUpdateRequestSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicObjectId: PublicObjectIdSchema,
    StandardError: StandardErrorSchema,
  })
  .post('/settings/currencies/2026-09/central-fx-rates/add-currency', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CurrencyCreateRequest',
    response: { 200: 'ExchangeRate', default: t.Void() },
    detail: {
      tags: ['Central FX rates'],
      summary: 'Add a new currency with central exchange rates.',
      description:
        'Create a new currency with central exchange rates in the portal. Unsupported currencies cannot be added here.',
      operationId:
        'post-/settings/currencies/2026-09/central-fx-rates/add-currency_/settings/v3/currencies/central-fx-rates/add-currency',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .get('/settings/currencies/2026-09/central-fx-rates/information', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CentralExchangeRatesInformation', default: t.Void() },
    detail: {
      tags: ['Central FX rates'],
      summary: 'Retrieve information about the central exchange rates feature.',
      description:
        'Retrieve details on whether the central exchange rates feature is enabled for the portal.',
      operationId:
        'get-/settings/currencies/2026-09/central-fx-rates/information_/settings/v3/currencies/central-fx-rates/information',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .get('/settings/currencies/2026-09/central-fx-rates/unsupported-currencies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseCurrencyCodeInfoNoPaging', default: t.Void() },
    detail: {
      tags: ['Central FX rates'],
      summary: 'Retrieve currencies not supported by central exchange rates.',
      description:
        'Retrieve a list of currency codes that are not supported by the central exchange rates. Unsupported currencies will need to be manually updated.',
      operationId:
        'get-/settings/currencies/2026-09/central-fx-rates/unsupported-currencies_/settings/v3/currencies/central-fx-rates/unsupported-currencies',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .get('/settings/currencies/2026-09/codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseCurrencyCodeInfoNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all currency codes',
      description: 'Retrieve a list of all available currency codes and their names.',
      operationId: 'get-/settings/currencies/2026-09/codes',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .get('/settings/currencies/2026-09/company-currency', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanyCurrency', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get the company currency',
      description:
        'Get the details for the company currency. The company currency is used in deal totals, reports, and the default currency for new deals.',
      operationId: 'get-/settings/currencies/2026-09/company-currency',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .put('/settings/currencies/2026-09/company-currency', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompanyCurrencyUpdateRequest',
    response: { 200: 'CompanyCurrency', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Set or update the company currency.',
      description: 'Set or update the primary company currency.',
      operationId: 'put-/settings/currencies/2026-09/company-currency',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .get('/settings/currencies/2026-09/exchange-rates', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsCurrencies202609ExchangeRatesQuery,
    response: { 200: 'CollectionResponseExchangeRateForwardPaging', default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Get exchange rates',
      description: 'Get a list of exchange rates',
      operationId: 'get-/settings/currencies/2026-09/exchange-rates',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .post('/settings/currencies/2026-09/exchange-rates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExchangeRateCreateRequest',
    response: { 200: 'ExchangeRate', default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Add a new exchange rate',
      description: 'Create a new exchange rate with specified conversion rate and currency codes.',
      operationId: 'post-/settings/currencies/2026-09/exchange-rates',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .post('/settings/currencies/2026-09/exchange-rates/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputExchangeRateCreateRequest',
    response: {
      201: 'BatchResponseExchangeRate',
      207: 'BatchResponseExchangeRateWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Create multiple exchange rates',
      description: 'Create multiple exchange rates in a single request.',
      operationId: 'post-/settings/currencies/2026-09/exchange-rates/batch/create',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .post('/settings/currencies/2026-09/exchange-rates/batch/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicObjectId',
    response: {
      200: 'BatchResponseExchangeRate',
      207: 'BatchResponseExchangeRateWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve multiple rates',
      description:
        'Retrieve the details of multiple exchange rates in a single request, specified by their IDs.',
      operationId: 'post-/settings/currencies/2026-09/exchange-rates/batch/read',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .post('/settings/currencies/2026-09/exchange-rates/batch/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputExchangeRateUpdateRequest',
    response: {
      200: 'BatchResponseExchangeRate',
      207: 'BatchResponseExchangeRateWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Update multiple exchange rates',
      description: 'Update the conversion rates for multiple exchange rates in a batch operation.',
      operationId: 'post-/settings/currencies/2026-09/exchange-rates/batch/update',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .get('/settings/currencies/2026-09/exchange-rates/current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseExchangeRateNoPaging', default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Get all current exchange rates',
      description: 'Retrieve all current exchange rates for all currency pairs.',
      operationId: 'get-/settings/currencies/2026-09/exchange-rates/current',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .post('/settings/currencies/2026-09/exchange-rates/update-visibility', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CurrencyPairUpdate',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Change the visibility of a specific currency pairs',
      description:
        'Change the visibility setting for a currency pair. This will hide or display a currency pair for users in the HubSpot app.',
      operationId: 'post-/settings/currencies/2026-09/exchange-rates/update-visibility',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
  .get('/settings/currencies/2026-09/exchange-rates/:exchangeRateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingsCurrencies202609ExchangeRatesExchangeRateIdParams,
    response: { 200: 'ExchangeRate', default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Get the details for a specific exchange rate',
      description: 'Retrieve the details for a specific exchange rate specified by its ID.',
      operationId: 'get-/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['settings.currencies.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .patch('/settings/currencies/2026-09/exchange-rates/:exchangeRateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.patchSettingsCurrencies202609ExchangeRatesExchangeRateIdParams,
    body: 'ExchangeRateMultiplier',
    response: { 200: 'ExchangeRate', default: t.Void() },
    detail: {
      tags: ['Exchange rates'],
      summary: 'Update a conversion rate',
      description: 'Update an existing conversion rate, specified by its ID.',
      operationId: 'patch-/settings/currencies/2026-09/exchange-rates/{exchangeRateId}',
      security: [{ oauth2: ['settings.currencies.write'] }],
    },
  })
