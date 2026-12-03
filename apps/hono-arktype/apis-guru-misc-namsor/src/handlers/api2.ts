import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchCorridorInSchema,
  BatchFirstLastNameGenderInSchema,
  BatchFirstLastNameGeoInSchema,
  BatchFirstLastNameGeoZippedInSchema,
  BatchFirstLastNameInSchema,
  BatchFirstLastNamePhoneNumberGeoInSchema,
  BatchFirstLastNamePhoneNumberInSchema,
  BatchMatchPersonalFirstLastNameInSchema,
  BatchNameGeoInSchema,
  BatchNameInSchema,
  BatchPersonalNameGeoInSchema,
  BatchPersonalNameGeoSubdivisionInSchema,
  BatchPersonalNameInSchema,
  BatchPersonalNameSubdivisionInSchema,
} from '../components'

export const api2Handler = new Hono()
  .get(
    '/api2/json/anonymize/:source/:anonymized/:token',
    sValidator(
      'param',
      type({
        source: 'string',
        anonymized: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/apiKeyInfo', (c) => { throw new Error('Not implemented') })
  .get('/api2/json/apiServices', (c) => { throw new Error('Not implemented') })
  .get('/api2/json/apiStatus', (c) => { throw new Error('Not implemented') })
  .get('/api2/json/apiUsage', (c) => { throw new Error('Not implemented') })
  .get('/api2/json/apiUsageHistory', (c) => { throw new Error('Not implemented') })
  .get('/api2/json/apiUsageHistoryAggregate', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/castegroupIndianFull/:subDivisionIso31662/:personalNameFull',
    sValidator('param', type({ subDivisionIso31662: 'string', personalNameFull: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    sValidator('json', BatchPersonalNameSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator('param', type({ chineseSurnameLatin: 'string', chineseGivenNameLatin: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesGenderBatch',
    sValidator('json', BatchFirstLastNameGenderInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      type({
        chineseSurnameLatin: 'string',
        chineseGivenNameLatin: 'string',
        knownGender: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    sValidator(
      'param',
      type({
        chineseSurnameLatin: 'string',
        chineseGivenNameLatin: 'string',
        chineseName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameMatchBatch',
    sValidator('json', BatchMatchPersonalFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    sValidator(
      'param',
      type({
        countryIso2From: 'string',
        firstNameFrom: 'string',
        lastNameFrom: 'string',
        countryIso2To: 'string',
        firstNameTo: 'string',
        lastNameTo: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/corridorBatch', sValidator('json', BatchCorridorInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/country/:personalNameFull',
    sValidator('param', type({ personalNameFull: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/countryBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    sValidator('param', type({ countryIso2: 'string', firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/diasporaBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/gender/:firstName',
    sValidator('param', type({ firstName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    sValidator('param', type({ firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderChineseName/:chineseName',
    sValidator('param', type({ chineseName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator('param', type({ chineseSurnameLatin: 'string', chineseGivenNameLatin: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFull/:fullName',
    sValidator('param', type({ fullName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderFullBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    sValidator('param', type({ fullName: 'string', countryIso2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    sValidator('json', BatchPersonalNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    sValidator('param', type({ firstName: 'string', lastName: 'string', countryIso2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderGeoBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    sValidator('param', type({ japaneseSurname: 'string', japaneseGivenName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    sValidator('param', type({ japaneseName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameFullBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    sValidator('json', BatchFirstLastNameGenderInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    sValidator('param', type({ japaneseSurnameLatin: 'string', japaneseGivenNameLatin: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      type({
        japaneseSurnameLatin: 'string',
        japaneseGivenNameLatin: 'string',
        knownGender: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameKanjiCandidatesBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    sValidator('param', type({ japaneseSurnameKanji: 'string', japaneseGivenNameKanji: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameLatinCandidatesBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    sValidator(
      'param',
      type({
        japaneseSurnameLatin: 'string',
        japaneseGivenNameLatin: 'string',
        japaneseName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameMatchBatch',
    sValidator('json', BatchMatchPersonalFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    sValidator(
      'param',
      type({
        japaneseSurnameLatin: 'string',
        japaneseGivenNameLatin: 'string',
        japaneseName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    sValidator(
      'param',
      type({
        source: 'string',
        learnable: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    sValidator('param', type({ properNoun: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeBatch', sValidator('json', BatchNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    sValidator('param', type({ properNoun: 'string', countryIso2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeGeoBatch', sValidator('json', BatchNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/origin/:firstName/:lastName',
    sValidator('param', type({ firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/originBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/parseChineseName/:chineseName',
    sValidator('param', type({ chineseName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    sValidator('param', type({ japaneseName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    sValidator('param', type({ nameFull: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    sValidator('param', type({ nameFull: 'string', countryIso2: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/parseNameBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .post('/api2/json/parseNameGeoBatch', sValidator('json', BatchPersonalNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    sValidator('param', type({ firstName: 'string', lastName: 'string', phoneNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeBatch',
    sValidator('json', BatchFirstLastNamePhoneNumberInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    sValidator(
      'param',
      type({
        firstName: 'string',
        lastName: 'string',
        phoneNumber: 'string',
        countryIso2: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeGeoBatch',
    sValidator('json', BatchFirstLastNamePhoneNumberGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    sValidator(
      'param',
      type({
        firstName: 'string',
        lastName: 'string',
        phoneNumber: 'string',
        phoneNumberE164: 'string',
        countryIso2: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    sValidator('param', type({ chineseName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/pinyinChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    sValidator(
      'param',
      type({ countryIso2: 'string', subDivisionIso31662: 'string', personalNameFull: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionFullBatch',
    sValidator('json', BatchPersonalNameGeoSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull',
    sValidator('param', type({ subDivisionIso31662: 'string', personalNameFull: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionIndianFullBatch',
    sValidator('json', BatchPersonalNameSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/softwareVersion', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/subclassification/:countryIso2/:firstName/:lastName',
    sValidator('param', type({ countryIso2: 'string', firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    sValidator('param', type({ firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    sValidator('param', type({ classifierName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    sValidator('param', type({ firstName: 'string', lastName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    sValidator('param', type({ firstName: 'string', lastName: 'string', zip5Code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    sValidator('json', BatchFirstLastNameGeoZippedInSchema),
    (c) => { throw new Error('Not implemented') },
  )
