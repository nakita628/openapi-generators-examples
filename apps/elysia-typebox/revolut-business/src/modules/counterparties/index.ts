import { Elysia, t } from 'elysia'
import {
  AccountCurrencySchema,
  BankCountryCodeSchema,
  CounterpartiesSchema,
  CounterpartySchema,
  CounterpartyAccountSchema,
  CounterpartyAddressSchema,
  CounterpartyCardSchema,
  CounterpartyCountriesResponseSchema,
  CounterpartyCountrySchema,
  CounterpartyRequirementsFieldSchema,
  CounterpartyRequirementsFieldOptionSchema,
  CounterpartyRequirementsFieldRegexSchema,
  CounterpartyRequirementsResponseSchema,
  CountryCodeSchema,
  CountryCodeCardSchema,
  CurrencySchema,
  ErrorSchema,
  ErrorWithIdSchema,
  ProfileTypeSchema,
  UpdateCounterpartyPaymentMethodAddressSchema,
  UpdateCounterpartyPaymentMethodRequestSchema,
} from '../../components/schemas'
import { CounterpartiesModel } from './model'

export const counterparties = new Elysia()
  .model({
    AccountCurrency: AccountCurrencySchema,
    BankCountryCode: BankCountryCodeSchema,
    Counterparties: CounterpartiesSchema,
    Counterparty: CounterpartySchema,
    CounterpartyAccount: CounterpartyAccountSchema,
    CounterpartyAddress: CounterpartyAddressSchema,
    CounterpartyCard: CounterpartyCardSchema,
    CounterpartyCountriesResponse: CounterpartyCountriesResponseSchema,
    CounterpartyCountry: CounterpartyCountrySchema,
    CounterpartyRequirementsField: CounterpartyRequirementsFieldSchema,
    CounterpartyRequirementsFieldOption: CounterpartyRequirementsFieldOptionSchema,
    CounterpartyRequirementsFieldRegex: CounterpartyRequirementsFieldRegexSchema,
    CounterpartyRequirementsResponse: CounterpartyRequirementsResponseSchema,
    CountryCode: CountryCodeSchema,
    CountryCodeCard: CountryCodeCardSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    ErrorWithId: ErrorWithIdSchema,
    ProfileType: ProfileTypeSchema,
    UpdateCounterpartyPaymentMethodAddress: UpdateCounterpartyPaymentMethodAddressSchema,
    UpdateCounterpartyPaymentMethodRequest: UpdateCounterpartyPaymentMethodRequestSchema,
  })
  .get('/counterparties', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CounterpartiesModel.getCounterpartiesQuery,
    headers: CounterpartiesModel.getCounterpartiesHeaders,
    response: { 200: 'Counterparties', 400: 'Error', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['Counterparties'],
      summary: 'Retrieve a list of counterparties',
      description:
        'Get all the counterparties that you have created, or use the query parameters to filter the results. \n\nThe counterparties are sorted by the `created_at` date in reverse chronological order.\n\nThe returned counterparties are **paginated**. \nThe maximum number of counterparties returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last counterparty returned in the previous response.\n\nFor more information, see the guides: [Retrieve counterparties](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/retrieve-counterparties).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getCounterparties',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/counterparties/countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CounterpartiesModel.getCounterpartyCountriesHeaders,
    response: { 200: 'CounterpartyCountriesResponse', default: 'ErrorWithId' },
    detail: {
      tags: ['Counterparties'],
      summary: 'Check supported countries and currencies',
      description:
        'Retrieve all supported bank countries and their available currencies for counterparty creation.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nUse this endpoint to discover which country and currency combinations are supported before checking field requirements with the [Check counterparty field requirements endpoint](https://developer.revolut.com/docs/api/business#get-counterparty-requirements).\n\nFor more details, see the guide: **Check supported counterparty countries and currencies** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-supported-counterparty-countries-and-currencies).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getCounterpartyCountries',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/counterparties/fields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CounterpartiesModel.getCounterpartyRequirementsQuery,
    headers: CounterpartiesModel.getCounterpartyRequirementsHeaders,
    response: {
      200: 'CounterpartyRequirementsResponse',
      400: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Counterparties'],
      summary: 'Check counterparty field requirements',
      description:
        "Retrieve the list of conditionally required or applicable fields for creating a counterparty together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a counterparty via the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty), certain fields (such as `first_name`, `last_name`, `company_name`, `tax_id`, `route`, or `account_type`) become required depending on the counterparty's bank country, currency, and profile type.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\nOnly the fields relevant to the specific context are returned.\nThe input parameters (`country`, `currency`, and `recipient_type`) are intentionally excluded from the response.\n\nFor more details, see the guide: **Check counterparty field requirements** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-counterparty-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getCounterpartyRequirements',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .patch(
    '/counterparties/:counterparty_id/payment-methods/:payment_method_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: CounterpartiesModel.updateCounterpartyPaymentMethodParams,
      headers: CounterpartiesModel.updateCounterpartyPaymentMethodHeaders,
      body: 'UpdateCounterpartyPaymentMethodRequest',
      response: { 204: t.Void(), default: 'ErrorWithId' },
      detail: {
        tags: ['Counterparties'],
        summary: "Update a counterparty's payment method",
        description:
          "Update the **address** of a counterparty's payment method.\n\n:::tip [What is a payment method?]\nA payment method is an individual account or card linked to a counterparty. When you [retrieve a counterparty](https://developer.revolut.com/docs/api/business#get-counterparty), the response includes an `accounts` array and a `cards` array — each entry in these arrays is a payment method with its own `id`.\n:::\n\nAs only bank account payment methods have an address, you can use this endpoint to update the address of a counterparty's bank account.\n\nTo get the `payment_method_id` for the bank account, [retrieve the counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) and use the `id` from the `accounts` array in the response.\n\nYou must provide the full address object — all required address fields must be present in the request.\nOmitted optional fields will retain their existing values.\n\nFor more information, see the guide: [Update a counterparty's payment method](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/update-counterparty-payment-method).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
        operationId: 'updateCounterpartyPaymentMethod',
        security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      },
    },
  )
