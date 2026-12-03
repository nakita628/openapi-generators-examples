import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String,
          anonymized: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          token: Schema.String,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesGenderBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chineseSurnameLatin: Schema.String,
          chineseGivenNameLatin: Schema.String,
          knownGender: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chineseSurnameLatin: Schema.String,
          chineseGivenNameLatin: Schema.String,
          chineseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameMatchBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2From: Schema.String,
          firstNameFrom: Schema.String,
          lastNameFrom: Schema.String,
          countryIso2To: Schema.String,
          firstNameTo: Schema.String,
          lastNameTo: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/corridorBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchCorridorInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/country/:personalNameFull',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ personalNameFull: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/countryBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/diasporaBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ firstName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseName/:chineseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFull/:fullName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fullName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fullName: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderGeoBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ japaneseSurname: Schema.String, japaneseGivenName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameFullBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          knownGender: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameKanjiCandidatesBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameKanji: Schema.String,
          japaneseGivenNameKanji: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameLatinCandidatesBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          japaneseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameMatchBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          japaneseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String,
          learnable: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ properNoun: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/nameTypeBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ properNoun: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/nameTypeGeoBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/origin/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/originBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseChineseName/:chineseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nameFull: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ nameFull: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseNameGeoBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeGeoBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
          phoneNumberE164: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/pinyinChineseNameBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          subDivisionIso31662: Schema.String,
          personalNameFull: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionFullBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionIndianFullBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api2/json/softwareVersion', (c) => { throw new Error('Not implemented') })
  .get(
    '/api2/json/subclassification/:countryIso2/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ classifierName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          zip5Code: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    sValidator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoZippedInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
