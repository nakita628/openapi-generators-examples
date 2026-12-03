import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        source: Type.String(),
        anonymized: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        token: Type.String(),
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
    tbValidator(
      'param',
      Type.Object({ subDivisionIso31662: Type.String(), personalNameFull: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    tbValidator('json', BatchPersonalNameSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    tbValidator(
      'param',
      Type.Object({ chineseSurnameLatin: Type.String(), chineseGivenNameLatin: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesBatch',
    tbValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesGenderBatch',
    tbValidator('json', BatchFirstLastNameGenderInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    tbValidator(
      'param',
      Type.Object({
        chineseSurnameLatin: Type.String(),
        chineseGivenNameLatin: Type.String(),
        knownGender: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    tbValidator(
      'param',
      Type.Object({
        chineseSurnameLatin: Type.String(),
        chineseGivenNameLatin: Type.String(),
        chineseName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameMatchBatch',
    tbValidator('json', BatchMatchPersonalFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    tbValidator(
      'param',
      Type.Object({
        countryIso2From: Type.String(),
        firstNameFrom: Type.String(),
        lastNameFrom: Type.String(),
        countryIso2To: Type.String(),
        firstNameTo: Type.String(),
        lastNameTo: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/corridorBatch', tbValidator('json', BatchCorridorInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/country/:personalNameFull',
    tbValidator('param', Type.Object({ personalNameFull: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/countryBatch', tbValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    tbValidator(
      'param',
      Type.Object({
        countryIso2: Type.String(),
        firstName: Type.String(),
        lastName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/diasporaBatch', tbValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/gender/:firstName',
    tbValidator('param', Type.Object({ firstName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    tbValidator('param', Type.Object({ firstName: Type.String(), lastName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderBatch', tbValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderChineseName/:chineseName',
    tbValidator('param', Type.Object({ chineseName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    tbValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    tbValidator(
      'param',
      Type.Object({ chineseSurnameLatin: Type.String(), chineseGivenNameLatin: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    tbValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFull/:fullName',
    tbValidator('param', Type.Object({ fullName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderFullBatch', tbValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    tbValidator('param', Type.Object({ fullName: Type.String(), countryIso2: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    tbValidator('json', BatchPersonalNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    tbValidator(
      'param',
      Type.Object({
        firstName: Type.String(),
        lastName: Type.String(),
        countryIso2: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/genderGeoBatch', tbValidator('json', BatchFirstLastNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    tbValidator(
      'param',
      Type.Object({ japaneseSurname: Type.String(), japaneseGivenName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    tbValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    tbValidator('param', Type.Object({ japaneseName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameFullBatch',
    tbValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    tbValidator('json', BatchFirstLastNameGenderInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    tbValidator(
      'param',
      Type.Object({ japaneseSurnameLatin: Type.String(), japaneseGivenNameLatin: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    tbValidator(
      'param',
      Type.Object({
        japaneseSurnameLatin: Type.String(),
        japaneseGivenNameLatin: Type.String(),
        knownGender: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameKanjiCandidatesBatch',
    tbValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    tbValidator(
      'param',
      Type.Object({ japaneseSurnameKanji: Type.String(), japaneseGivenNameKanji: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameLatinCandidatesBatch',
    tbValidator('json', BatchFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    tbValidator(
      'param',
      Type.Object({
        japaneseSurnameLatin: Type.String(),
        japaneseGivenNameLatin: Type.String(),
        japaneseName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameMatchBatch',
    tbValidator('json', BatchMatchPersonalFirstLastNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    tbValidator(
      'param',
      Type.Object({
        japaneseSurnameLatin: Type.String(),
        japaneseGivenNameLatin: Type.String(),
        japaneseName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    tbValidator(
      'param',
      Type.Object({
        source: Type.String(),
        learnable: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    tbValidator('param', Type.Object({ properNoun: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeBatch', tbValidator('json', BatchNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    tbValidator('param', Type.Object({ properNoun: Type.String(), countryIso2: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/nameTypeGeoBatch', tbValidator('json', BatchNameGeoInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/origin/:firstName/:lastName',
    tbValidator('param', Type.Object({ firstName: Type.String(), lastName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/originBatch', tbValidator('json', BatchFirstLastNameInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/parseChineseName/:chineseName',
    tbValidator('param', Type.Object({ chineseName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    tbValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    tbValidator('param', Type.Object({ japaneseName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    tbValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    tbValidator('param', Type.Object({ nameFull: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    tbValidator('param', Type.Object({ nameFull: Type.String(), countryIso2: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api2/json/parseNameBatch', tbValidator('json', BatchPersonalNameInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api2/json/parseNameGeoBatch',
    tbValidator('json', BatchPersonalNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    tbValidator(
      'param',
      Type.Object({
        firstName: Type.String(),
        lastName: Type.String(),
        phoneNumber: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeBatch',
    tbValidator('json', BatchFirstLastNamePhoneNumberInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    tbValidator(
      'param',
      Type.Object({
        firstName: Type.String(),
        lastName: Type.String(),
        phoneNumber: Type.String(),
        countryIso2: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeGeoBatch',
    tbValidator('json', BatchFirstLastNamePhoneNumberGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    tbValidator(
      'param',
      Type.Object({
        firstName: Type.String(),
        lastName: Type.String(),
        phoneNumber: Type.String(),
        phoneNumberE164: Type.String(),
        countryIso2: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    tbValidator('param', Type.Object({ chineseName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/pinyinChineseNameBatch',
    tbValidator('json', BatchPersonalNameInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    tbValidator(
      'param',
      Type.Object({
        countryIso2: Type.String(),
        subDivisionIso31662: Type.String(),
        personalNameFull: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionFullBatch',
    tbValidator('json', BatchPersonalNameGeoSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull',
    tbValidator(
      'param',
      Type.Object({ subDivisionIso31662: Type.String(), personalNameFull: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionIndianFullBatch',
    tbValidator('json', BatchPersonalNameSubdivisionInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/softwareVersion', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/subclassification/:countryIso2/:firstName/:lastName',
    tbValidator(
      'param',
      Type.Object({
        countryIso2: Type.String(),
        firstName: Type.String(),
        lastName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationBatch',
    tbValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    tbValidator('param', Type.Object({ firstName: Type.String(), lastName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    tbValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    tbValidator('param', Type.Object({ classifierName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    tbValidator('param', Type.Object({ firstName: Type.String(), lastName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    tbValidator('json', BatchFirstLastNameGeoInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    tbValidator(
      'param',
      Type.Object({ firstName: Type.String(), lastName: Type.String(), zip5Code: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    tbValidator('json', BatchFirstLastNameGeoZippedInSchema),
    (c) => { throw new Error('Not implemented') },
  )
