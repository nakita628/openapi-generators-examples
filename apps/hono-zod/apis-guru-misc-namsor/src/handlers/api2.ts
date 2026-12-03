import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ source: z.string(), anonymized: z.stringbool(), token: z.string() }),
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
    sValidator(
      'param',
      z.object({ subDivisionIso31662: z.string(), personalNameFull: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    sValidator('json', BatchPersonalNameSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator(
      'param',
      z.object({ chineseSurnameLatin: z.string(), chineseGivenNameLatin: z.string() }),
    ),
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
      z.object({
        chineseSurnameLatin: z.string(),
        chineseGivenNameLatin: z.string(),
        knownGender: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    sValidator(
      'param',
      z.object({
        chineseSurnameLatin: z.string(),
        chineseGivenNameLatin: z.string(),
        chineseName: z.string(),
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
      z.object({
        countryIso2From: z.string(),
        firstNameFrom: z.string(),
        lastNameFrom: z.string(),
        countryIso2To: z.string(),
        firstNameTo: z.string(),
        lastNameTo: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/corridorBatch', sValidator('json', BatchCorridorInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/country/:personalNameFull',
    sValidator('param', z.object({ personalNameFull: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/countryBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    sValidator(
      'param',
      z.object({ countryIso2: z.string(), firstName: z.string(), lastName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/diasporaBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/gender/:firstName',
    sValidator('param', z.object({ firstName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    sValidator('param', z.object({ firstName: z.string(), lastName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderChineseName/:chineseName',
    sValidator('param', z.object({ chineseName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator(
      'param',
      z.object({ chineseSurnameLatin: z.string(), chineseGivenNameLatin: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFull/:fullName',
    sValidator('param', z.object({ fullName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderFullBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    sValidator('param', z.object({ fullName: z.string(), countryIso2: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    sValidator('json', BatchPersonalNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    sValidator(
      'param',
      z.object({ firstName: z.string(), lastName: z.string(), countryIso2: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderGeoBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    sValidator('param', z.object({ japaneseSurname: z.string(), japaneseGivenName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    sValidator('param', z.object({ japaneseName: z.string() })),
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
    sValidator(
      'param',
      z.object({ japaneseSurnameLatin: z.string(), japaneseGivenNameLatin: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      z.object({
        japaneseSurnameLatin: z.string(),
        japaneseGivenNameLatin: z.string(),
        knownGender: z.string(),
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
    sValidator(
      'param',
      z.object({ japaneseSurnameKanji: z.string(), japaneseGivenNameKanji: z.string() }),
    ),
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
      z.object({
        japaneseSurnameLatin: z.string(),
        japaneseGivenNameLatin: z.string(),
        japaneseName: z.string(),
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
      z.object({
        japaneseSurnameLatin: z.string(),
        japaneseGivenNameLatin: z.string(),
        japaneseName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    sValidator(
      'param',
      z.object({ source: z.string(), learnable: z.stringbool(), token: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    sValidator('param', z.object({ properNoun: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeBatch', sValidator('json', BatchNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    sValidator('param', z.object({ properNoun: z.string(), countryIso2: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeGeoBatch', sValidator('json', BatchNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/origin/:firstName/:lastName',
    sValidator('param', z.object({ firstName: z.string(), lastName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/originBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/parseChineseName/:chineseName',
    sValidator('param', z.object({ chineseName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    sValidator('param', z.object({ japaneseName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    sValidator('param', z.object({ nameFull: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    sValidator('param', z.object({ nameFull: z.string(), countryIso2: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/parseNameBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .post('/api2/json/parseNameGeoBatch', sValidator('json', BatchPersonalNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    sValidator(
      'param',
      z.object({ firstName: z.string(), lastName: z.string(), phoneNumber: z.string() }),
    ),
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
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        phoneNumber: z.string(),
        countryIso2: z.string(),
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
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        phoneNumber: z.string(),
        phoneNumberE164: z.string(),
        countryIso2: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    sValidator('param', z.object({ chineseName: z.string() })),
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
      z.object({
        countryIso2: z.string(),
        subDivisionIso31662: z.string(),
        personalNameFull: z.string(),
      }),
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
    sValidator(
      'param',
      z.object({ subDivisionIso31662: z.string(), personalNameFull: z.string() }),
    ),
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
    sValidator(
      'param',
      z.object({ countryIso2: z.string(), firstName: z.string(), lastName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    sValidator('param', z.object({ firstName: z.string(), lastName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    sValidator('param', z.object({ classifierName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    sValidator('param', z.object({ firstName: z.string(), lastName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    sValidator(
      'param',
      z.object({ firstName: z.string(), lastName: z.string(), zip5Code: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    sValidator('json', BatchFirstLastNameGeoZippedInSchema),
    (c) => { throw new Error('Not implemented') },
  )
