import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiCardQuery: t.Object({ type: t.Optional(t.String()) }),
  getApiCardHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiCardTypesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiFinanceCountriesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiFinanceCryptoAddressQuery: t.Object({
    cryptoType: t.Optional(t.String({ maxLength: 100 })),
  }),
  getApiFinanceCryptoAddressHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiFinanceCryptoAddressTypesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiFinanceIbanByCountryCodeParams: t.Object({ countryCode: t.String({ maxLength: 2 }) }),
  getApiFinanceIbanByCountryCodeHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiFinanceVatValidatorQuery: t.Object({ country: t.String(), vat: t.String() }),
  postApiFinanceVatValidatorHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiMiscCulturesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiMiscRandomAddressQuery: t.Object({
    number: t.Integer({ format: 'int32', minimum: 1, maximum: 1000 }),
    culture: t.Optional(t.String({ maxLength: 100, default: 'en' })),
  }),
  getApiMiscRandomAddressHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiNameQuery: t.Object({
    nameType: t.UnionEnum(['firstname', 'surname', 'fullname'], { default: undefined }),
    quantity: t.Integer({ format: 'int32', minimum: 1, maximum: 5000 }),
  }),
  getApiNameHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiNameBrandNameQuery: t.Object({ startingWords: t.String({ maxLength: 100 }) }),
  postApiNameBrandNameHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiNameBusinessNameQuery: t.Object({
    number: t.Integer({ format: 'int32', minimum: 1, maximum: 1000 }),
    cultureCode: t.Optional(t.String({ default: 'en_US' })),
  }),
  postApiNameBusinessNameHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiNameCulturesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiNameSuggestionsQuery: t.Object({ startingWords: t.String({ maxLength: 100 }) }),
  getApiNameSuggestionsHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiPhoneCountriesHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiPhoneGenerateQuery: t.Object({
    CountryCode: t.String({ maxLength: 2 }),
    Quantity: t.Integer({ format: 'int32', minimum: 1, maximum: 1000 }),
  }),
  getApiPhoneGenerateHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiPhoneIMEIQuery: t.Object({
    Quantity: t.Integer({ format: 'int32', minimum: 1, maximum: 1000 }),
  }),
  getApiPhoneIMEIHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiPhoneValidateQuery: t.Object({
    telephone: t.String({ maxLength: 25 }),
    CountryCode: t.Optional(t.String({ maxLength: 2 })),
  }),
  getApiPhoneValidateHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiSocialNumberHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiSocialNumberQuery: t.Object({
    idType: t.UnionEnum(['VAT', 'SSN'], { default: undefined }),
  }),
  postApiSocialNumberHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiTextHumanizeHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiTextLoremIpsumQuery: t.Object({
    loremType: t.UnionEnum(['normal', 'business'], { default: undefined }),
    type: t.UnionEnum(['paragraphs', 'words'], { default: undefined }),
    number: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getApiTextLoremIpsumHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  getApiTextPasswordQuery: t.Object({
    length: t.Integer({ format: 'int32', minimum: 3, maximum: 250 }),
    hasDigits: t.Boolean(),
    hasUppercase: t.Boolean(),
    hasSpecial: t.Boolean(),
  }),
  getApiTextPasswordHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiTextReviewQuery: t.Object({
    product: t.String({ maxLength: 50 }),
    quantity: t.Integer({ format: 'int32', minimum: 1, maximum: 500 }),
  }),
  postApiTextReviewHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
  postApiTextTransformQuery: t.Object({
    textActionType: t.UnionEnum(['Transform', 'Replace'], { default: undefined }),
    caseType: t.Optional(
      t.UnionEnum(['LowerCase', 'UpperCase', 'SentenceCase', 'TitleCase'], { default: undefined }),
    ),
    find: t.Optional(t.String()),
    replace: t.Optional(t.String()),
  }),
  postApiTextTransformHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
