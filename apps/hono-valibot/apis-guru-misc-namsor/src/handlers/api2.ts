import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        source: v.string(),
        anonymized: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        token: v.string(),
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
    sValidator(
      'param',
      v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }),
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
      v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }),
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
      v.object({
        chineseSurnameLatin: v.string(),
        chineseGivenNameLatin: v.string(),
        knownGender: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    sValidator(
      'param',
      v.object({
        chineseSurnameLatin: v.string(),
        chineseGivenNameLatin: v.string(),
        chineseName: v.string(),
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
      v.object({
        countryIso2From: v.string(),
        firstNameFrom: v.string(),
        lastNameFrom: v.string(),
        countryIso2To: v.string(),
        firstNameTo: v.string(),
        lastNameTo: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/corridorBatch', sValidator('json', BatchCorridorInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/country/:personalNameFull',
    sValidator('param', v.object({ personalNameFull: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/countryBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    sValidator(
      'param',
      v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/diasporaBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/gender/:firstName',
    sValidator('param', v.object({ firstName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    sValidator('param', v.object({ firstName: v.string(), lastName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderChineseName/:chineseName',
    sValidator('param', v.object({ chineseName: v.string() })),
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
      v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }),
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
    sValidator('param', v.object({ fullName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderFullBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    sValidator('param', v.object({ fullName: v.string(), countryIso2: v.string() })),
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
      v.object({ firstName: v.string(), lastName: v.string(), countryIso2: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderGeoBatch', sValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    sValidator('param', v.object({ japaneseSurname: v.string(), japaneseGivenName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    sValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    sValidator('param', v.object({ japaneseName: v.string() })),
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
      v.object({ japaneseSurnameLatin: v.string(), japaneseGivenNameLatin: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      v.object({
        japaneseSurnameLatin: v.string(),
        japaneseGivenNameLatin: v.string(),
        knownGender: v.string(),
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
      v.object({ japaneseSurnameKanji: v.string(), japaneseGivenNameKanji: v.string() }),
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
      v.object({
        japaneseSurnameLatin: v.string(),
        japaneseGivenNameLatin: v.string(),
        japaneseName: v.string(),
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
      v.object({
        japaneseSurnameLatin: v.string(),
        japaneseGivenNameLatin: v.string(),
        japaneseName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    sValidator(
      'param',
      v.object({
        source: v.string(),
        learnable: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    sValidator('param', v.object({ properNoun: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeBatch', sValidator('json', BatchNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    sValidator('param', v.object({ properNoun: v.string(), countryIso2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeGeoBatch', sValidator('json', BatchNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/origin/:firstName/:lastName',
    sValidator('param', v.object({ firstName: v.string(), lastName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/originBatch', sValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/parseChineseName/:chineseName',
    sValidator('param', v.object({ chineseName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    sValidator('param', v.object({ japaneseName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    sValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    sValidator('param', v.object({ nameFull: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    sValidator('param', v.object({ nameFull: v.string(), countryIso2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/parseNameBatch', sValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .post('/api2/json/parseNameGeoBatch', sValidator('json', BatchPersonalNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    sValidator(
      'param',
      v.object({ firstName: v.string(), lastName: v.string(), phoneNumber: v.string() }),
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
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        phoneNumber: v.string(),
        countryIso2: v.string(),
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
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        phoneNumber: v.string(),
        phoneNumberE164: v.string(),
        countryIso2: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    sValidator('param', v.object({ chineseName: v.string() })),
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
      v.object({
        countryIso2: v.string(),
        subDivisionIso31662: v.string(),
        personalNameFull: v.string(),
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
      v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }),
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
      v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }),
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
    sValidator('param', v.object({ firstName: v.string(), lastName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    sValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    sValidator('param', v.object({ classifierName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    sValidator('param', v.object({ firstName: v.string(), lastName: v.string() })),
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
      v.object({ firstName: v.string(), lastName: v.string(), zip5Code: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    sValidator('json', BatchFirstLastNameGeoZippedInSchema),
    (c) => { throw new Error('Not implemented') },
  )
