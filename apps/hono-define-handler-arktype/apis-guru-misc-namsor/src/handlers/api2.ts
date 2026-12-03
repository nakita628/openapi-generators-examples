import { Hono } from 'hono'
import {
  getApi2JsonAnonymizeSourceAnonymizedTokenHandler,
  getApi2JsonApiKeyInfoHandler,
  getApi2JsonApiServicesHandler,
  getApi2JsonApiStatusHandler,
  getApi2JsonApiUsageHandler,
  getApi2JsonApiUsageHistoryHandler,
  getApi2JsonApiUsageHistoryAggregateHandler,
  getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullHandler,
  postApi2JsonCastegroupIndianFullBatchHandler,
  getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinHandler,
  postApi2JsonChineseNameCandidatesBatchHandler,
  postApi2JsonChineseNameCandidatesGenderBatchHandler,
  getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderHandler,
  getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameHandler,
  postApi2JsonChineseNameMatchBatchHandler,
  getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToHandler,
  postApi2JsonCorridorBatchHandler,
  getApi2JsonCountryPersonalNameFullHandler,
  postApi2JsonCountryBatchHandler,
  getApi2JsonDiasporaCountryIso2FirstNameLastNameHandler,
  postApi2JsonDiasporaBatchHandler,
  getApi2JsonGenderFirstNameHandler,
  getApi2JsonGenderFirstNameLastNameHandler,
  postApi2JsonGenderBatchHandler,
  getApi2JsonGenderChineseNameChineseNameHandler,
  postApi2JsonGenderChineseNameBatchHandler,
  getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinHandler,
  postApi2JsonGenderChineseNamePinyinBatchHandler,
  getApi2JsonGenderFullFullNameHandler,
  postApi2JsonGenderFullBatchHandler,
  getApi2JsonGenderFullGeoFullNameCountryIso2Handler,
  postApi2JsonGenderFullGeoBatchHandler,
  getApi2JsonGenderGeoFirstNameLastNameCountryIso2Handler,
  postApi2JsonGenderGeoBatchHandler,
  getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameHandler,
  postApi2JsonGenderJapaneseNameBatchHandler,
  getApi2JsonGenderJapaneseNameFullJapaneseNameHandler,
  postApi2JsonGenderJapaneseNameFullBatchHandler,
  postApi2JsonJapaneseNameGenderKanjiCandidatesBatchHandler,
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinHandler,
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderHandler,
  postApi2JsonJapaneseNameKanjiCandidatesBatchHandler,
  getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiHandler,
  postApi2JsonJapaneseNameLatinCandidatesBatchHandler,
  getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler,
  postApi2JsonJapaneseNameMatchBatchHandler,
  getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler,
  getApi2JsonLearnableSourceLearnableTokenHandler,
  getApi2JsonNameTypeProperNounHandler,
  postApi2JsonNameTypeBatchHandler,
  getApi2JsonNameTypeGeoProperNounCountryIso2Handler,
  postApi2JsonNameTypeGeoBatchHandler,
  getApi2JsonOriginFirstNameLastNameHandler,
  postApi2JsonOriginBatchHandler,
  getApi2JsonParseChineseNameChineseNameHandler,
  postApi2JsonParseChineseNameBatchHandler,
  getApi2JsonParseJapaneseNameJapaneseNameHandler,
  postApi2JsonParseJapaneseNameBatchHandler,
  getApi2JsonParseNameNameFullHandler,
  getApi2JsonParseNameNameFullCountryIso2Handler,
  postApi2JsonParseNameBatchHandler,
  postApi2JsonParseNameGeoBatchHandler,
  getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberHandler,
  postApi2JsonPhoneCodeBatchHandler,
  getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Handler,
  postApi2JsonPhoneCodeGeoBatchHandler,
  getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Handler,
  getApi2JsonPinyinChineseNameChineseNameHandler,
  postApi2JsonPinyinChineseNameBatchHandler,
  getApi2JsonRegionsHandler,
  getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullHandler,
  postApi2JsonReligionFullBatchHandler,
  getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullHandler,
  postApi2JsonReligionIndianFullBatchHandler,
  getApi2JsonSoftwareVersionHandler,
  getApi2JsonSubclassificationCountryIso2FirstNameLastNameHandler,
  postApi2JsonSubclassificationBatchHandler,
  getApi2JsonSubclassificationIndianFirstNameLastNameHandler,
  postApi2JsonSubclassificationIndianBatchHandler,
  getApi2JsonTaxonomyClassesClassifierNameHandler,
  getApi2JsonUsRaceEthnicityFirstNameLastNameHandler,
  postApi2JsonUsRaceEthnicityBatchHandler,
  getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeHandler,
  postApi2JsonUsZipRaceEthnicityBatchHandler,
} from '../routes'

export const api2Handler = new Hono()
  .get(
    '/api2/json/anonymize/:source/:anonymized/:token',
    getApi2JsonAnonymizeSourceAnonymizedTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiKeyInfo',
    getApi2JsonApiKeyInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiServices',
    getApi2JsonApiServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiStatus',
    getApi2JsonApiStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiUsage',
    getApi2JsonApiUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiUsageHistory',
    getApi2JsonApiUsageHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/apiUsageHistoryAggregate',
    getApi2JsonApiUsageHistoryAggregateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/castegroupIndianFull/:subDivisionIso31662/:personalNameFull',
    getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    postApi2JsonCastegroupIndianFullBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/chineseNameCandidatesBatch',
    postApi2JsonChineseNameCandidatesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/chineseNameCandidatesGenderBatch',
    postApi2JsonChineseNameCandidatesGenderBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/chineseNameMatchBatch',
    postApi2JsonChineseNameMatchBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/corridorBatch',
    postApi2JsonCorridorBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/country/:personalNameFull',
    getApi2JsonCountryPersonalNameFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/countryBatch',
    postApi2JsonCountryBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    getApi2JsonDiasporaCountryIso2FirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/diasporaBatch',
    postApi2JsonDiasporaBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/gender/:firstName',
    getApi2JsonGenderFirstNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    getApi2JsonGenderFirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderBatch',
    postApi2JsonGenderBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderChineseName/:chineseName',
    getApi2JsonGenderChineseNameChineseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    postApi2JsonGenderChineseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    postApi2JsonGenderChineseNamePinyinBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderFull/:fullName',
    getApi2JsonGenderFullFullNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderFullBatch',
    postApi2JsonGenderFullBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    getApi2JsonGenderFullGeoFullNameCountryIso2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    postApi2JsonGenderFullGeoBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    getApi2JsonGenderGeoFirstNameLastNameCountryIso2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderGeoBatch',
    postApi2JsonGenderGeoBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    postApi2JsonGenderJapaneseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    getApi2JsonGenderJapaneseNameFullJapaneseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/genderJapaneseNameFullBatch',
    postApi2JsonGenderJapaneseNameFullBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    postApi2JsonJapaneseNameGenderKanjiCandidatesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/japaneseNameKanjiCandidatesBatch',
    postApi2JsonJapaneseNameKanjiCandidatesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/japaneseNameLatinCandidatesBatch',
    postApi2JsonJapaneseNameLatinCandidatesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/japaneseNameMatchBatch',
    postApi2JsonJapaneseNameMatchBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    getApi2JsonLearnableSourceLearnableTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/nameType/:properNoun',
    getApi2JsonNameTypeProperNounHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/nameTypeBatch',
    postApi2JsonNameTypeBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    getApi2JsonNameTypeGeoProperNounCountryIso2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/nameTypeGeoBatch',
    postApi2JsonNameTypeGeoBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/origin/:firstName/:lastName',
    getApi2JsonOriginFirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/originBatch',
    postApi2JsonOriginBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/parseChineseName/:chineseName',
    getApi2JsonParseChineseNameChineseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    postApi2JsonParseChineseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    getApi2JsonParseJapaneseNameJapaneseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    postApi2JsonParseJapaneseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/parseName/:nameFull',
    getApi2JsonParseNameNameFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    getApi2JsonParseNameNameFullCountryIso2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/parseNameBatch',
    postApi2JsonParseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/parseNameGeoBatch',
    postApi2JsonParseNameGeoBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/phoneCodeBatch',
    postApi2JsonPhoneCodeBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Handler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/phoneCodeGeoBatch',
    postApi2JsonPhoneCodeGeoBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Handler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    getApi2JsonPinyinChineseNameChineseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/pinyinChineseNameBatch',
    postApi2JsonPinyinChineseNameBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/regions',
    getApi2JsonRegionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/religionFullBatch',
    postApi2JsonReligionFullBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull',
    getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api2/json/religionIndianFullBatch',
    postApi2JsonReligionIndianFullBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/softwareVersion',
    getApi2JsonSoftwareVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/subclassification/:countryIso2/:firstName/:lastName',
    getApi2JsonSubclassificationCountryIso2FirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/subclassificationBatch',
    postApi2JsonSubclassificationBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    getApi2JsonSubclassificationIndianFirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    postApi2JsonSubclassificationIndianBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    getApi2JsonTaxonomyClassesClassifierNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    getApi2JsonUsRaceEthnicityFirstNameLastNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    postApi2JsonUsRaceEthnicityBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    postApi2JsonUsZipRaceEthnicityBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
