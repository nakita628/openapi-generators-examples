import { Elysia, t } from 'elysia'
import {
  APIBillingPeriodUsageOutSchema,
  APIClassifierOutSchema,
  APIClassifierTaxonomyOutSchema,
  APIClassifiersStatusOutSchema,
  APICounterV2OutSchema,
  APIKeyOutSchema,
  APIPeriodUsageOutSchema,
  APIPlanSubscriptionOutSchema,
  APIServiceOutSchema,
  APIServicesOutSchema,
  APIUsageAggregatedOutSchema,
  APIUsageHistoryOutSchema,
  BatchCorridorInSchema,
  BatchCorridorOutSchema,
  BatchFirstLastNameDiasporaedOutSchema,
  BatchFirstLastNameGenderInSchema,
  BatchFirstLastNameGenderedOutSchema,
  BatchFirstLastNameGeoInSchema,
  BatchFirstLastNameGeoSubclassificationOutSchema,
  BatchFirstLastNameGeoZippedInSchema,
  BatchFirstLastNameInSchema,
  BatchFirstLastNameOriginedOutSchema,
  BatchFirstLastNamePhoneCodedOutSchema,
  BatchFirstLastNamePhoneNumberGeoInSchema,
  BatchFirstLastNamePhoneNumberInSchema,
  BatchFirstLastNameUSRaceEthnicityOutSchema,
  BatchMatchPersonalFirstLastNameInSchema,
  BatchNameGeoInSchema,
  BatchNameInSchema,
  BatchNameMatchCandidatesOutSchema,
  BatchNameMatchedOutSchema,
  BatchPersonalNameCastegroupOutSchema,
  BatchPersonalNameGenderedOutSchema,
  BatchPersonalNameGeoInSchema,
  BatchPersonalNameGeoOutSchema,
  BatchPersonalNameGeoSubdivisionInSchema,
  BatchPersonalNameInSchema,
  BatchPersonalNameParsedOutSchema,
  BatchPersonalNameReligionedOutSchema,
  BatchPersonalNameSubdivisionInSchema,
  BatchProperNounCategorizedOutSchema,
  CorridorInSchema,
  CorridorOutSchema,
  FactInSchema,
  FeedbackLoopOutSchema,
  FirstLastNameDiasporaedOutSchema,
  FirstLastNameGenderInSchema,
  FirstLastNameGenderedOutSchema,
  FirstLastNameGeoInSchema,
  FirstLastNameGeoSubclassificationOutSchema,
  FirstLastNameGeoZippedInSchema,
  FirstLastNameInSchema,
  FirstLastNameOriginedOutSchema,
  FirstLastNameOutSchema,
  FirstLastNamePhoneCodedOutSchema,
  FirstLastNamePhoneNumberGeoInSchema,
  FirstLastNamePhoneNumberInSchema,
  FirstLastNameUSRaceEthnicityOutSchema,
  MatchPersonalFirstLastNameInSchema,
  NameGeoInSchema,
  NameInSchema,
  NameMatchCandidateOutSchema,
  NameMatchCandidatesOutSchema,
  NameMatchedOutSchema,
  PersonalNameCastegroupOutSchema,
  PersonalNameGenderedOutSchema,
  PersonalNameGeoInSchema,
  PersonalNameGeoOutSchema,
  PersonalNameGeoSubdivisionInSchema,
  PersonalNameInSchema,
  PersonalNameParsedOutSchema,
  PersonalNameReligionedOutSchema,
  PersonalNameSubdivisionInSchema,
  ProperNounCategorizedOutSchema,
  RegionISOSchema,
  RegionOutSchema,
  SoftwareVersionOutSchema,
} from '../../components/schemas'
import { Api2Model } from './model'

export const api2 = new Elysia()
  .model({
    APIBillingPeriodUsageOut: APIBillingPeriodUsageOutSchema,
    APIClassifierOut: APIClassifierOutSchema,
    APIClassifierTaxonomyOut: APIClassifierTaxonomyOutSchema,
    APIClassifiersStatusOut: APIClassifiersStatusOutSchema,
    APICounterV2Out: APICounterV2OutSchema,
    APIKeyOut: APIKeyOutSchema,
    APIPeriodUsageOut: APIPeriodUsageOutSchema,
    APIPlanSubscriptionOut: APIPlanSubscriptionOutSchema,
    APIServiceOut: APIServiceOutSchema,
    APIServicesOut: APIServicesOutSchema,
    APIUsageAggregatedOut: APIUsageAggregatedOutSchema,
    APIUsageHistoryOut: APIUsageHistoryOutSchema,
    BatchCorridorIn: BatchCorridorInSchema,
    BatchCorridorOut: BatchCorridorOutSchema,
    BatchFirstLastNameDiasporaedOut: BatchFirstLastNameDiasporaedOutSchema,
    BatchFirstLastNameGenderIn: BatchFirstLastNameGenderInSchema,
    BatchFirstLastNameGenderedOut: BatchFirstLastNameGenderedOutSchema,
    BatchFirstLastNameGeoIn: BatchFirstLastNameGeoInSchema,
    BatchFirstLastNameGeoSubclassificationOut: BatchFirstLastNameGeoSubclassificationOutSchema,
    BatchFirstLastNameGeoZippedIn: BatchFirstLastNameGeoZippedInSchema,
    BatchFirstLastNameIn: BatchFirstLastNameInSchema,
    BatchFirstLastNameOriginedOut: BatchFirstLastNameOriginedOutSchema,
    BatchFirstLastNamePhoneCodedOut: BatchFirstLastNamePhoneCodedOutSchema,
    BatchFirstLastNamePhoneNumberGeoIn: BatchFirstLastNamePhoneNumberGeoInSchema,
    BatchFirstLastNamePhoneNumberIn: BatchFirstLastNamePhoneNumberInSchema,
    BatchFirstLastNameUSRaceEthnicityOut: BatchFirstLastNameUSRaceEthnicityOutSchema,
    BatchMatchPersonalFirstLastNameIn: BatchMatchPersonalFirstLastNameInSchema,
    BatchNameGeoIn: BatchNameGeoInSchema,
    BatchNameIn: BatchNameInSchema,
    BatchNameMatchCandidatesOut: BatchNameMatchCandidatesOutSchema,
    BatchNameMatchedOut: BatchNameMatchedOutSchema,
    BatchPersonalNameCastegroupOut: BatchPersonalNameCastegroupOutSchema,
    BatchPersonalNameGenderedOut: BatchPersonalNameGenderedOutSchema,
    BatchPersonalNameGeoIn: BatchPersonalNameGeoInSchema,
    BatchPersonalNameGeoOut: BatchPersonalNameGeoOutSchema,
    BatchPersonalNameGeoSubdivisionIn: BatchPersonalNameGeoSubdivisionInSchema,
    BatchPersonalNameIn: BatchPersonalNameInSchema,
    BatchPersonalNameParsedOut: BatchPersonalNameParsedOutSchema,
    BatchPersonalNameReligionedOut: BatchPersonalNameReligionedOutSchema,
    BatchPersonalNameSubdivisionIn: BatchPersonalNameSubdivisionInSchema,
    BatchProperNounCategorizedOut: BatchProperNounCategorizedOutSchema,
    CorridorIn: CorridorInSchema,
    CorridorOut: CorridorOutSchema,
    FactIn: FactInSchema,
    FeedbackLoopOut: FeedbackLoopOutSchema,
    FirstLastNameDiasporaedOut: FirstLastNameDiasporaedOutSchema,
    FirstLastNameGenderIn: FirstLastNameGenderInSchema,
    FirstLastNameGenderedOut: FirstLastNameGenderedOutSchema,
    FirstLastNameGeoIn: FirstLastNameGeoInSchema,
    FirstLastNameGeoSubclassificationOut: FirstLastNameGeoSubclassificationOutSchema,
    FirstLastNameGeoZippedIn: FirstLastNameGeoZippedInSchema,
    FirstLastNameIn: FirstLastNameInSchema,
    FirstLastNameOriginedOut: FirstLastNameOriginedOutSchema,
    FirstLastNameOut: FirstLastNameOutSchema,
    FirstLastNamePhoneCodedOut: FirstLastNamePhoneCodedOutSchema,
    FirstLastNamePhoneNumberGeoIn: FirstLastNamePhoneNumberGeoInSchema,
    FirstLastNamePhoneNumberIn: FirstLastNamePhoneNumberInSchema,
    FirstLastNameUSRaceEthnicityOut: FirstLastNameUSRaceEthnicityOutSchema,
    MatchPersonalFirstLastNameIn: MatchPersonalFirstLastNameInSchema,
    NameGeoIn: NameGeoInSchema,
    NameIn: NameInSchema,
    NameMatchCandidateOut: NameMatchCandidateOutSchema,
    NameMatchCandidatesOut: NameMatchCandidatesOutSchema,
    NameMatchedOut: NameMatchedOutSchema,
    PersonalNameCastegroupOut: PersonalNameCastegroupOutSchema,
    PersonalNameGenderedOut: PersonalNameGenderedOutSchema,
    PersonalNameGeoIn: PersonalNameGeoInSchema,
    PersonalNameGeoOut: PersonalNameGeoOutSchema,
    PersonalNameGeoSubdivisionIn: PersonalNameGeoSubdivisionInSchema,
    PersonalNameIn: PersonalNameInSchema,
    PersonalNameParsedOut: PersonalNameParsedOutSchema,
    PersonalNameReligionedOut: PersonalNameReligionedOutSchema,
    PersonalNameSubdivisionIn: PersonalNameSubdivisionInSchema,
    ProperNounCategorizedOut: ProperNounCategorizedOutSchema,
    RegionISO: RegionISOSchema,
    RegionOut: RegionOutSchema,
    SoftwareVersionOut: SoftwareVersionOutSchema,
  })
  .get('/api2/json/anonymize/:source/:anonymized/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.anonymizeParams,
    response: { 200: 'APIKeyOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Activate/deactivate anonymization for a source.',
      operationId: 'anonymize',
    },
  })
  .get('/api2/json/apiKeyInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIKeyOut', 401: t.Void() },
    detail: { tags: ['admin'], summary: 'Read API Key info.', operationId: 'apiKeyInfo' },
  })
  .get('/api2/json/apiServices', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIServicesOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary:
        'List of classification services and usage cost in Units per classification (default is 1=ONE Unit). Some API endpoints (ex. Corridor) combine multiple classifiers.',
      operationId: 'availableServices',
    },
  })
  .get('/api2/json/apiStatus', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIClassifiersStatusOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary:
        'Prints the current status of the classifiers. A classifier name in apiStatus corresponds to a service name in apiServices.',
      operationId: 'apiStatus',
    },
  })
  .get('/api2/json/apiUsage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIPeriodUsageOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Print current API usage.',
      operationId: 'apiUsage',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/apiUsageHistory', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIUsageHistoryOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Print historical API usage.',
      operationId: 'apiUsageHistory',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/apiUsageHistoryAggregate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIUsageAggregatedOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Print historical API usage (in an aggregated view, by service, by day/hour/min).',
      operationId: 'apiUsageHistoryAggregate',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/castegroupIndianFull/:subDivisionIso31662/:personalNameFull',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.castegroupIndianFullParams,
      response: { 200: 'PersonalNameCastegroupOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['indian'],
        summary:
          '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of a personal full name.',
        operationId: 'castegroupIndianFull',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/castegroupIndianFullBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameSubdivisionIn',
    response: {
      200: 'BatchPersonalNameCastegroupOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['indian'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of up to 100 personal full names. ',
      operationId: 'castegroupIndianFullBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.chineseNameCandidatesParams,
      response: { 200: 'NameMatchCandidatesOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['chinese'],
        summary: 'Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming',
        operationId: 'chineseNameCandidates',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/chineseNameCandidatesBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchNameMatchCandidatesOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
      operationId: 'chineseNameCandidatesBatch',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/chineseNameCandidatesGenderBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGenderIn',
    response: { 200: 'BatchNameMatchCandidatesOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname) ex. Wang Xiaoming.',
      operationId: 'chineseNameCandidatesGenderBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.chineseNameGenderCandidatesParams,
      response: { 200: 'NameMatchCandidatesOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['chinese'],
        summary:
          "Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming - having a known gender ('male' or 'female')",
        operationId: 'chineseNameGenderCandidates',
        security: [{ api_key: [] }],
      },
    },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.chineseNameMatchParams,
      response: { 200: 'NameMatchedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['chinese'],
        summary:
          'Return a score for matching Chinese name ex. 王晓明 with a romanized name ex. Wang Xiaoming',
        operationId: 'chineseNameMatch',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/chineseNameMatchBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMatchPersonalFirstLastNameIn',
    response: { 200: 'BatchNameMatchedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
      operationId: 'chineseNameMatchBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.corridorParams,
      response: { 200: 'CorridorOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['personal'],
        summary:
          '[USES 20 UNITS PER NAME COUPLE] Infer several classifications for a cross border interaction between names (ex. remit, travel, intl com)',
        operationId: 'corridor',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/corridorBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchCorridorIn',
    response: { 200: 'BatchCorridorOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 20 UNITS PER NAME PAIR] Infer several classifications for up to 100 cross border interaction between names (ex. remit, travel, intl com)',
      operationId: 'corridorBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/country/:personalNameFull', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.countryParams,
    response: { 200: 'PersonalNameGeoOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of residence of a personal full name, or one surname. Assumes names as they are in the country of residence OR the country of origin.',
      operationId: 'country',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/countryBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameGeoOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of residence of up to 100 personal full names, or surnames. Assumes names as they are in the country of residence OR the country of origin.',
      operationId: 'countryBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/diaspora/:countryIso2/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.diasporaParams,
    response: { 200: 'FirstLastNameDiasporaedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of a personal name, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
      operationId: 'diaspora',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/diasporaBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoIn',
    response: {
      200: 'BatchFirstLastNameDiasporaedOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of up to 100 personal names, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
      operationId: 'diasporaBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/gender/:firstName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderParams,
    response: { 200: 'FirstLastNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        "Infer the likely gender of a just a fiven name, assuming default 'US' local context. Please use preferably full names and local geographic context for better accuracy.",
      operationId: 'gender',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/gender/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.gender_1Params,
    response: { 200: 'FirstLastNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary: 'Infer the likely gender of a name.',
      operationId: 'gender_1',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchFirstLastNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely gender of up to 100 names, detecting automatically the cultural context.',
      operationId: 'genderBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderChineseName/:chineseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderChineseNameParams,
    response: { 200: 'PersonalNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary: 'Infer the likely gender of a Chinese full name ex. 王晓明',
      operationId: 'genderChineseName',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderChineseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary: 'Infer the likely gender of up to 100 full names ex. 王晓明',
      operationId: 'genderChineseNameBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.genderChineseNamePinyinParams,
      response: { 200: 'FirstLastNameGenderedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['chinese'],
        summary: 'Infer the likely gender of a Chinese name in LATIN (Pinyin).',
        operationId: 'genderChineseNamePinyin',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/genderChineseNamePinyinBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchFirstLastNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary: 'Infer the likely gender of up to 100 Chinese names in LATIN (Pinyin).',
      operationId: 'genderChineseNamePinyinBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderFull/:fullName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderFullParams,
    response: { 200: 'PersonalNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary: 'Infer the likely gender of a full name, ex. John H. Smith',
      operationId: 'genderFull',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderFullBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely gender of up to 100 full names, detecting automatically the cultural context.',
      operationId: 'genderFullBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderFullGeo/:fullName/:countryIso2', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderFullGeoParams,
    response: { 200: 'PersonalNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary: 'Infer the likely gender of a full name, given a local context (ISO2 country code).',
      operationId: 'genderFullGeo',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderFullGeoBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameGeoIn',
    response: { 200: 'BatchPersonalNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely gender of up to 100 full names, with a given cultural context (country ISO2 code).',
      operationId: 'genderFullGeoBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderGeo/:firstName/:lastName/:countryIso2', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderGeoParams,
    response: { 200: 'FirstLastNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary: 'Infer the likely gender of a name, given a local context (ISO2 country code).',
      operationId: 'genderGeo',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderGeoBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoIn',
    response: { 200: 'BatchFirstLastNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely gender of up to 100 names, each given a local context (ISO2 country code).',
      operationId: 'genderGeoBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderJapaneseNamePinyinParams,
    response: { 200: 'FirstLastNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary: 'Infer the likely gender of a Japanese name in LATIN (Pinyin).',
      operationId: 'genderJapaneseNamePinyin',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderJapaneseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchFirstLastNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary: 'Infer the likely gender of up to 100 Japanese names in LATIN (Pinyin).',
      operationId: 'genderJapaneseNamePinyinBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/genderJapaneseNameFull/:japaneseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.genderJapaneseNameFullParams,
    response: { 200: 'PersonalNameGenderedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary: 'Infer the likely gender of a Japanese full name ex. 王晓明',
      operationId: 'genderJapaneseNameFull',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/genderJapaneseNameFullBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameGenderedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary: 'Infer the likely gender of up to 100 full names',
      operationId: 'genderJapaneseNameFullBatch',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/japaneseNameGenderKanjiCandidatesBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGenderIn',
    response: { 200: 'BatchNameMatchCandidatesOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname) with KNOWN gender, ex. Yamamoto Sanae',
      operationId: 'japaneseNameGenderKanjiCandidatesBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.japaneseNameKanjiCandidatesParams,
      response: { 200: 'NameMatchCandidatesOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['japanese'],
        summary:
          'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae',
        operationId: 'japaneseNameKanjiCandidates',
        security: [{ api_key: [] }],
      },
    },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.japaneseNameKanjiCandidates_1Params,
      response: { 200: 'NameMatchCandidatesOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['japanese'],
        summary:
          'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae - and a known gender.',
        operationId: 'japaneseNameKanjiCandidates_1',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/japaneseNameKanjiCandidatesBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchNameMatchCandidatesOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname), ex. Yamamoto Sanae',
      operationId: 'japaneseNameKanjiCandidatesBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.japaneseNameLatinCandidatesParams,
      response: { 200: 'NameMatchCandidatesOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['japanese'],
        summary: 'Romanize japanese name, based on the name in Kanji.',
        operationId: 'japaneseNameLatinCandidates',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/japaneseNameLatinCandidatesBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchNameMatchCandidatesOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary: 'Romanize japanese names, based on the name in KANJI',
      operationId: 'japaneseNameLatinCandidatesBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.japaneseNameMatchParams,
      response: { 200: 'NameMatchedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['japanese'],
        summary:
          'Return a score for matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
        operationId: 'japaneseNameMatch',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/japaneseNameMatchBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMatchPersonalFirstLastNameIn',
    response: { 200: 'BatchNameMatchedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary:
        'Return a score for matching a list of Japanese names in KANJI ex. 山本 早苗 with romanized names ex. Yamamoto Sanae',
      operationId: 'japaneseNameMatchBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.japaneseNameMatchFeedbackLoopParams,
      response: { 200: 'FeedbackLoopOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['japanese'],
        summary:
          '[CREDITS 1 UNIT] Feedback loop to better perform matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
        operationId: 'japaneseNameMatchFeedbackLoop',
        security: [{ api_key: [] }],
      },
    },
  )
  .get('/api2/json/learnable/:source/:learnable/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.learnableParams,
    response: { 200: 'APIKeyOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Activate/deactivate learning from a source.',
      operationId: 'learnable',
    },
  })
  .get('/api2/json/nameType/:properNoun', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.nameTypeParams,
    response: { 200: 'ProperNounCategorizedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['general'],
      summary:
        'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
      operationId: 'nameType',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/nameTypeBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchNameIn',
    response: { 200: 'BatchProperNounCategorizedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['general'],
      summary:
        'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
      operationId: 'nameTypeBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/nameTypeGeo/:properNoun/:countryIso2', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.nameTypeGeoParams,
    response: { 200: 'ProperNounCategorizedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['general'],
      summary:
        'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
      operationId: 'nameTypeGeo',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/nameTypeGeoBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchNameGeoIn',
    response: { 200: 'BatchProperNounCategorizedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['general'],
      summary:
        'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
      operationId: 'nameTypeGeoBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/origin/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.originParams,
    response: { 200: 'FirstLastNameOriginedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely country of origin of a personal name. Assumes names as they are in the country of origin. For US, CA, AU, NZ and other melting-pots : use 'diaspora' instead.",
      operationId: 'origin',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/originBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameIn',
    response: { 200: 'BatchFirstLastNameOriginedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of origin of up to 100 names, detecting automatically the cultural context.',
      operationId: 'originBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/parseChineseName/:chineseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.parseChineseNameParams,
    response: { 200: 'PersonalNameParsedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name)',
      operationId: 'parseChineseName',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/parseChineseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameParsedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name).',
      operationId: 'parseChineseNameBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/parseJapaneseName/:japaneseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.parseJapaneseNameParams,
    response: { 200: 'PersonalNameParsedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary:
        'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae',
      operationId: 'parseJapaneseName',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/parseJapaneseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameParsedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['japanese'],
      summary:
        'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae ',
      operationId: 'parseJapaneseNameBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/parseName/:nameFull', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.parseNameParams,
    response: { 200: 'PersonalNameParsedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. ',
      operationId: 'parseName',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/parseName/:nameFull/:countryIso2', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.parseNameGeoParams,
    response: { 200: 'PersonalNameParsedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. For better accuracy, provide a geographic context.',
      operationId: 'parseNameGeo',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/parseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameParsedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John.',
      operationId: 'parseNameBatch',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/parseNameGeoBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameGeoIn',
    response: { 200: 'BatchPersonalNameParsedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. Giving a local context improves precision. ',
      operationId: 'parseNameGeoBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/phoneCode/:firstName/:lastName/:phoneNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.phoneCodeParams,
    response: { 200: 'FirstLastNamePhoneCodedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['social'],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, given a personal name and formatted / unformatted phone number.',
      operationId: 'phoneCode',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/phoneCodeBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNamePhoneNumberIn',
    response: {
      200: 'BatchFirstLastNamePhoneCodedOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['social'],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, detecting automatically the local context given a name and formatted / unformatted phone number.',
      operationId: 'phoneCodeBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.phoneCodeGeoParams,
      response: { 200: 'FirstLastNamePhoneCodedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['social'],
        summary:
          '[USES 11 UNITS PER NAME] Infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
        operationId: 'phoneCodeGeo',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/phoneCodeGeoBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNamePhoneNumberGeoIn',
    response: {
      200: 'BatchFirstLastNamePhoneCodedOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['social'],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, with a local context (ISO2 country of residence).',
      operationId: 'phoneCodeGeoBatch',
      security: [{ api_key: [] }],
    },
  })
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.phoneCodeGeoFeedbackLoopParams,
      response: { 200: 'FirstLastNamePhoneCodedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['social'],
        summary:
          '[CREDITS 1 UNIT] Feedback loop to better infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
        operationId: 'phoneCodeGeoFeedbackLoop',
        security: [{ api_key: [] }],
      },
    },
  )
  .get('/api2/json/pinyinChineseName/:chineseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.pinyinChineseNameParams,
    response: { 200: 'PersonalNameParsedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Romanize the Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name)',
      operationId: 'pinyinChineseName',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/pinyinChineseNameBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameIn',
    response: { 200: 'BatchPersonalNameParsedOut', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['chinese'],
      summary:
        'Romanize a list of Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name).',
      operationId: 'pinyinChineseNameBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/regions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RegionOut', 401: t.Void() },
    detail: { tags: ['admin'], summary: 'Print basic source statistics.', operationId: 'regions' },
  })
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Api2Model.religionFullParams,
      response: { 200: 'PersonalNameReligionedOut', 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['personal'],
        summary:
          '[USES 10 UNITS PER NAME] Infer the likely religion of a personal full name. NB: only for INDIA (as of current version).',
        operationId: 'religionFull',
        security: [{ api_key: [] }],
      },
    },
  )
  .post('/api2/json/religionFullBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameGeoSubdivisionIn',
    response: {
      200: 'BatchPersonalNameReligionedOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['personal'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full names. NB: only for India as of currently.',
      operationId: 'religionFullBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.religionParams,
    response: { 200: 'PersonalNameReligionedOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['indian'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of a personal Indian full name, provided the Indian state or Union territory (NB/ this can be inferred using the subclassification endpoint).',
      operationId: 'religion',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/religionIndianFullBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchPersonalNameSubdivisionIn',
    response: {
      200: 'BatchPersonalNameReligionedOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['indian'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full Indian names, provided the subclassification at State or Union territory level (NB/ can be inferred using the subclassification endpoint).',
      operationId: 'religionIndianFullBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/softwareVersion', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SoftwareVersionOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Get the current software version',
      operationId: 'softwareVersion',
    },
  })
  .get('/api2/json/subclassification/:countryIso2/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.subclassificationParams,
    response: { 200: 'FirstLastNameGeoSubclassificationOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely origin of a name at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
      operationId: 'subclassification',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/subclassificationBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoIn',
    response: {
      200: 'BatchFirstLastNameGeoSubclassificationOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely origin of a list of up to 100 names at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
      operationId: 'subclassificationBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/subclassificationIndian/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.subclassificationIndianParams,
    response: { 200: 'FirstLastNameGeoSubclassificationOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['indian'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on the name.',
      operationId: 'subclassificationIndian',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/subclassificationIndianBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoIn',
    response: {
      200: 'BatchFirstLastNameGeoSubclassificationOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['indian'],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on a list of up to 100 names.',
      operationId: 'subclassificationIndianBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/taxonomyClasses/:classifierName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.taxonomyClassesParams,
    response: { 200: 'APIClassifierTaxonomyOut', 401: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Print the taxonomy classes valid for the given classifier.',
      operationId: 'taxonomyClasses',
    },
  })
  .get('/api2/json/usRaceEthnicity/:firstName/:lastName', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.usRaceEthnicityParams,
    response: { 200: 'FirstLastNameUSRaceEthnicityOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      operationId: 'usRaceEthnicity',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/usRaceEthnicityBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoIn',
    response: {
      200: 'BatchFirstLastNameUSRaceEthnicityOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      operationId: 'usRaceEthnicityBatch',
      security: [{ api_key: [] }],
    },
  })
  .get('/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code', ({ params }) => { throw new Error('Not implemented') }, {
    params: Api2Model.usRaceEthnicityZIP5Params,
    response: { 200: 'FirstLastNameUSRaceEthnicityOut', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy, using (optional) ZIP5 code info. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      operationId: 'usRaceEthnicityZIP5',
      security: [{ api_key: [] }],
    },
  })
  .post('/api2/json/usZipRaceEthnicityBatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchFirstLastNameGeoZippedIn',
    response: {
      200: 'BatchFirstLastNameUSRaceEthnicityOut',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['personal'],
      summary:
        "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy, with (optional) ZIP code. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      operationId: 'usZipRaceEthnicityBatch',
      security: [{ api_key: [] }],
    },
  })
