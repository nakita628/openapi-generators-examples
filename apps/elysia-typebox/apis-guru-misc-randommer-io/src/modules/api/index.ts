import { Elysia, t } from 'elysia'
import { NumberValidationSchema, TextDtoSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ NumberValidation: NumberValidationSchema, TextDto: TextDtoSchema })
  .get('/api/Card', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCardQuery,
    headers: ApiModel.getApiCardHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Card'], summary: 'Get Card', operationId: 'getApiCard' },
  })
  .get('/api/Card/Types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiCardTypesHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Card'], summary: 'Get available card types', operationId: 'getApiCardTypes' },
  })
  .get('/api/Finance/Countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiFinanceCountriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Finance'],
      summary: 'Get available countries',
      operationId: 'getApiFinanceCountries',
    },
  })
  .get('/api/Finance/CryptoAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiFinanceCryptoAddressQuery,
    headers: ApiModel.getApiFinanceCryptoAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Finance'],
      summary: 'Get crypto address',
      operationId: 'getApiFinanceCryptoAddress',
    },
  })
  .get('/api/Finance/CryptoAddress/Types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiFinanceCryptoAddressTypesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Finance'],
      summary: 'Get available crypto types',
      operationId: 'getApiFinanceCryptoAddressTypes',
    },
  })
  .get('/api/Finance/Iban/:countryCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiFinanceIbanByCountryCodeParams,
    headers: ApiModel.getApiFinanceIbanByCountryCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Finance'],
      summary: 'Get IBAN by countryCode',
      operationId: 'getApiFinanceIbanByCountryCode',
    },
  })
  .post('/api/Finance/Vat/Validator', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiFinanceVatValidatorQuery,
    headers: ApiModel.postApiFinanceVatValidatorHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Finance'], operationId: 'postApiFinanceVatValidator' },
  })
  .get('/api/Misc/Cultures', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiMiscCulturesHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Misc'], operationId: 'getApiMiscCultures' },
  })
  .get('/api/Misc/Random-Address', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMiscRandomAddressQuery,
    headers: ApiModel.getApiMiscRandomAddressHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Misc'], operationId: 'getApiMiscRandomAddress' },
  })
  .get('/api/Name', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNameQuery,
    headers: ApiModel.getApiNameHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Name'], summary: 'Get name', operationId: 'getApiName' },
  })
  .post('/api/Name/BrandName', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiNameBrandNameQuery,
    headers: ApiModel.postApiNameBrandNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Name'],
      summary: 'Generate brand name suggestions',
      operationId: 'postApiNameBrandName',
    },
  })
  .post('/api/Name/BusinessName', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiNameBusinessNameQuery,
    headers: ApiModel.postApiNameBusinessNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Name'],
      summary: 'Get business names for a specific culture',
      operationId: 'postApiNameBusinessName',
    },
  })
  .get('/api/Name/Cultures', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiNameCulturesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Name'],
      summary: 'Get available cultures',
      operationId: 'getApiNameCultures',
    },
  })
  .get('/api/Name/Suggestions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNameSuggestionsQuery,
    headers: ApiModel.getApiNameSuggestionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Name'],
      summary: 'Get business name suggestions',
      operationId: 'getApiNameSuggestions',
    },
  })
  .get('/api/Phone/Countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiPhoneCountriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Get available countries',
      operationId: 'getApiPhoneCountries',
    },
  })
  .get('/api/Phone/Generate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPhoneGenerateQuery,
    headers: ApiModel.getApiPhoneGenerateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Get bulk telephone numbers for a country',
      operationId: 'getApiPhoneGenerate',
    },
  })
  .get('/api/Phone/IMEI', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPhoneIMEIQuery,
    headers: ApiModel.getApiPhoneIMEIHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Phone'], summary: 'Get bulk imeis', operationId: 'getApiPhoneIMEI' },
  })
  .get('/api/Phone/Validate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPhoneValidateQuery,
    headers: ApiModel.getApiPhoneValidateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Validate a phone number',
      operationId: 'getApiPhoneValidate',
    },
  })
  .get('/api/SocialNumber', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiSocialNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['SocialNumber'],
      summary: 'Generate a social security number',
      operationId: 'getApiSocialNumber',
    },
  })
  .post('/api/SocialNumber', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSocialNumberQuery,
    headers: ApiModel.postApiSocialNumberHeaders,
    body: 'NumberValidation',
    response: { 200: t.Void() },
    detail: {
      tags: ['SocialNumber'],
      summary: 'Validate VAT/identity numbers',
      operationId: 'postApiSocialNumber',
    },
  })
  .post('/api/Text/Humanize', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiTextHumanizeHeaders,
    body: 'TextDto',
    response: { 200: t.Void() },
    detail: { tags: ['Text'], summary: 'Humanize text', operationId: 'postApiTextHumanize' },
  })
  .get('/api/Text/LoremIpsum', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTextLoremIpsumQuery,
    headers: ApiModel.getApiTextLoremIpsumHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Text'],
      summary: 'Generate lorem ipsum',
      operationId: 'getApiTextLoremIpsum',
    },
  })
  .get('/api/Text/Password', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTextPasswordQuery,
    headers: ApiModel.getApiTextPasswordHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Text'], summary: 'Generate password', operationId: 'getApiTextPassword' },
  })
  .post('/api/Text/Review', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiTextReviewQuery,
    headers: ApiModel.postApiTextReviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Text'],
      summary: 'Get reviews (max quantity=500)',
      operationId: 'postApiTextReview',
    },
  })
  .post('/api/Text/Transform', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiTextTransformQuery,
    headers: ApiModel.postApiTextTransformHeaders,
    body: 'TextDto',
    response: { 200: t.Void() },
    detail: { tags: ['Text'], summary: 'Transform text', operationId: 'postApiTextTransform' },
  })
