import { Hono } from 'hono'
import {
  getApiCardHandler,
  getApiCardTypesHandler,
  getApiFinanceCountriesHandler,
  getApiFinanceCryptoAddressHandler,
  getApiFinanceCryptoAddressTypesHandler,
  getApiFinanceIbanCountryCodeHandler,
  postApiFinanceVatValidatorHandler,
  getApiMiscCulturesHandler,
  getApiMiscRandomAddressHandler,
  getApiNameHandler,
  postApiNameBrandNameHandler,
  postApiNameBusinessNameHandler,
  getApiNameCulturesHandler,
  getApiNameSuggestionsHandler,
  getApiPhoneCountriesHandler,
  getApiPhoneGenerateHandler,
  getApiPhoneIMEIHandler,
  getApiPhoneValidateHandler,
  getApiSocialNumberHandler,
  postApiSocialNumberHandler,
  postApiTextHumanizeHandler,
  getApiTextLoremIpsumHandler,
  getApiTextPasswordHandler,
  postApiTextReviewHandler,
  postApiTextTransformHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/Card',
    getApiCardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Card/Types',
    getApiCardTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Finance/Countries',
    getApiFinanceCountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Finance/CryptoAddress',
    getApiFinanceCryptoAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Finance/CryptoAddress/Types',
    getApiFinanceCryptoAddressTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Finance/Iban/:countryCode',
    getApiFinanceIbanCountryCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Finance/Vat/Validator',
    postApiFinanceVatValidatorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Misc/Cultures',
    getApiMiscCulturesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Misc/Random-Address',
    getApiMiscRandomAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Name',
    getApiNameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Name/BrandName',
    postApiNameBrandNameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Name/BusinessName',
    postApiNameBusinessNameHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Name/Cultures',
    getApiNameCulturesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Name/Suggestions',
    getApiNameSuggestionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Phone/Countries',
    getApiPhoneCountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Phone/Generate',
    getApiPhoneGenerateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Phone/IMEI',
    getApiPhoneIMEIHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Phone/Validate',
    getApiPhoneValidateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/SocialNumber',
    getApiSocialNumberHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/SocialNumber',
    postApiSocialNumberHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Text/Humanize',
    postApiTextHumanizeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Text/LoremIpsum',
    getApiTextLoremIpsumHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Text/Password',
    getApiTextPasswordHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Text/Review',
    postApiTextReviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Text/Transform',
    postApiTextTransformHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
