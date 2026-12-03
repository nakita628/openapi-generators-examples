import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIClassifierTaxonomyOutSchema,
  APIClassifiersStatusOutSchema,
  APIKeyOutSchema,
  APIPeriodUsageOutSchema,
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
  CorridorOutSchema,
  FeedbackLoopOutSchema,
  FirstLastNameDiasporaedOutSchema,
  FirstLastNameGenderedOutSchema,
  FirstLastNameGeoSubclassificationOutSchema,
  FirstLastNameOriginedOutSchema,
  FirstLastNamePhoneCodedOutSchema,
  FirstLastNameUSRaceEthnicityOutSchema,
  NameMatchCandidatesOutSchema,
  NameMatchedOutSchema,
  PersonalNameCastegroupOutSchema,
  PersonalNameGenderedOutSchema,
  PersonalNameGeoOutSchema,
  PersonalNameParsedOutSchema,
  PersonalNameReligionedOutSchema,
  ProperNounCategorizedOutSchema,
  RegionOutSchema,
  SoftwareVersionOutSchema,
} from '../components'

const t = initTRPC.create()

export const api2Router = t.router({
  getApi2JsonAnonymizeSourceAnonymizedToken: t.procedure
    .input(type({ source: 'string', anonymized: 'boolean', token: 'string' }))
    .output(APIKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiKeyInfo: t.procedure.output(APIKeyOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiServices: t.procedure.output(APIServicesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiStatus: t.procedure.output(APIClassifiersStatusOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsage: t.procedure.output(APIPeriodUsageOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsageHistory: t.procedure.output(APIUsageHistoryOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsageHistoryAggregate: t.procedure.output(APIUsageAggregatedOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(type({ subDivisionIso31662: 'string', personalNameFull: 'string' }))
    .output(PersonalNameCastegroupOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCastegroupIndianFullBatch: t.procedure
    .input(BatchPersonalNameSubdivisionInSchema)
    .output(BatchPersonalNameCastegroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(type({ chineseSurnameLatin: 'string', chineseGivenNameLatin: 'string' }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesGenderBatch: t.procedure
    .input(BatchFirstLastNameGenderInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender:
    t.procedure
      .input(
        type({
          chineseSurnameLatin: 'string',
          chineseGivenNameLatin: 'string',
          knownGender: 'string',
        }),
      )
      .output(NameMatchCandidatesOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName: t.procedure
    .input(
      type({
        chineseSurnameLatin: 'string',
        chineseGivenNameLatin: 'string',
        chineseName: 'string',
      }),
    )
    .output(NameMatchedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameMatchBatch: t.procedure
    .input(BatchMatchPersonalFirstLastNameInSchema)
    .output(BatchNameMatchedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo:
    t.procedure
      .input(
        type({
          countryIso2From: 'string',
          firstNameFrom: 'string',
          lastNameFrom: 'string',
          countryIso2To: 'string',
          firstNameTo: 'string',
          lastNameTo: 'string',
        }),
      )
      .output(CorridorOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonCorridorBatch: t.procedure
    .input(BatchCorridorInSchema)
    .output(BatchCorridorOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCountryPersonalNameFull: t.procedure
    .input(type({ personalNameFull: 'string' }))
    .output(PersonalNameGeoOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCountryBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGeoOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonDiasporaCountryIso2FirstNameLastName: t.procedure
    .input(type({ countryIso2: 'string', firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameDiasporaedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonDiasporaBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameDiasporaedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstName: t.procedure
    .input(type({ firstName: 'string' }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstNameLastName: t.procedure
    .input(type({ firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNameChineseName: t.procedure
    .input(type({ chineseName: 'string' }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(type({ chineseSurnameLatin: 'string', chineseGivenNameLatin: 'string' }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNamePinyinBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullFullName: t.procedure
    .input(type({ fullName: 'string' }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullGeoFullNameCountryIso2: t.procedure
    .input(type({ fullName: 'string', countryIso2: 'string' }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullGeoBatch: t.procedure
    .input(BatchPersonalNameGeoInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderGeoFirstNameLastNameCountryIso2: t.procedure
    .input(type({ firstName: 'string', lastName: 'string', countryIso2: 'string' }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderGeoBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName: t.procedure
    .input(type({ japaneseSurname: 'string', japaneseGivenName: 'string' }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameFullJapaneseName: t.procedure
    .input(type({ japaneseName: 'string' }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameFullBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameGenderKanjiCandidatesBatch: t.procedure
    .input(BatchFirstLastNameGenderInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin: t.procedure
    .input(type({ japaneseSurnameLatin: 'string', japaneseGivenNameLatin: 'string' }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender:
    t.procedure
      .input(
        type({
          japaneseSurnameLatin: 'string',
          japaneseGivenNameLatin: 'string',
          knownGender: 'string',
        }),
      )
      .output(NameMatchCandidatesOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonJapaneseNameKanjiCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji: t.procedure
    .input(type({ japaneseSurnameKanji: 'string', japaneseGivenNameKanji: 'string' }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameLatinCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName: t.procedure
    .input(
      type({
        japaneseSurnameLatin: 'string',
        japaneseGivenNameLatin: 'string',
        japaneseName: 'string',
      }),
    )
    .output(NameMatchedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameMatchBatch: t.procedure
    .input(BatchMatchPersonalFirstLastNameInSchema)
    .output(BatchNameMatchedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName:
    t.procedure
      .input(
        type({
          japaneseSurnameLatin: 'string',
          japaneseGivenNameLatin: 'string',
          japaneseName: 'string',
        }),
      )
      .output(FeedbackLoopOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonLearnableSourceLearnableToken: t.procedure
    .input(type({ source: 'string', learnable: 'boolean', token: 'string' }))
    .output(APIKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeProperNoun: t.procedure
    .input(type({ properNoun: 'string' }))
    .output(ProperNounCategorizedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeBatch: t.procedure
    .input(BatchNameInSchema)
    .output(BatchProperNounCategorizedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeGeoProperNounCountryIso2: t.procedure
    .input(type({ properNoun: 'string', countryIso2: 'string' }))
    .output(ProperNounCategorizedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeGeoBatch: t.procedure
    .input(BatchNameGeoInSchema)
    .output(BatchProperNounCategorizedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonOriginFirstNameLastName: t.procedure
    .input(type({ firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameOriginedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonOriginBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameOriginedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseChineseNameChineseName: t.procedure
    .input(type({ chineseName: 'string' }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseJapaneseNameJapaneseName: t.procedure
    .input(type({ japaneseName: 'string' }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseJapaneseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFull: t.procedure
    .input(type({ nameFull: 'string' }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFullCountryIso2: t.procedure
    .input(type({ nameFull: 'string', countryIso2: 'string' }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameGeoBatch: t.procedure
    .input(BatchPersonalNameGeoInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeFirstNameLastNamePhoneNumber: t.procedure
    .input(type({ firstName: 'string', lastName: 'string', phoneNumber: 'string' }))
    .output(FirstLastNamePhoneCodedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeBatch: t.procedure
    .input(BatchFirstLastNamePhoneNumberInSchema)
    .output(BatchFirstLastNamePhoneCodedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2: t.procedure
    .input(
      type({
        firstName: 'string',
        lastName: 'string',
        phoneNumber: 'string',
        countryIso2: 'string',
      }),
    )
    .output(FirstLastNamePhoneCodedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeGeoBatch: t.procedure
    .input(BatchFirstLastNamePhoneNumberGeoInSchema)
    .output(BatchFirstLastNamePhoneCodedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2:
    t.procedure
      .input(
        type({
          firstName: 'string',
          lastName: 'string',
          phoneNumber: 'string',
          phoneNumberE164: 'string',
          countryIso2: 'string',
        }),
      )
      .output(FirstLastNamePhoneCodedOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonPinyinChineseNameChineseName: t.procedure
    .input(type({ chineseName: 'string' }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPinyinChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonRegions: t.procedure.output(RegionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull: t.procedure
    .input(
      type({ countryIso2: 'string', subDivisionIso31662: 'string', personalNameFull: 'string' }),
    )
    .output(PersonalNameReligionedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionFullBatch: t.procedure
    .input(BatchPersonalNameGeoSubdivisionInSchema)
    .output(BatchPersonalNameReligionedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(type({ subDivisionIso31662: 'string', personalNameFull: 'string' }))
    .output(PersonalNameReligionedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionIndianFullBatch: t.procedure
    .input(BatchPersonalNameSubdivisionInSchema)
    .output(BatchPersonalNameReligionedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSoftwareVersion: t.procedure.output(SoftwareVersionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonSubclassificationCountryIso2FirstNameLastName: t.procedure
    .input(type({ countryIso2: 'string', firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameGeoSubclassificationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGeoSubclassificationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSubclassificationIndianFirstNameLastName: t.procedure
    .input(type({ firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameGeoSubclassificationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationIndianBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGeoSubclassificationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonTaxonomyClassesClassifierName: t.procedure
    .input(type({ classifierName: 'string' }))
    .output(APIClassifierTaxonomyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityFirstNameLastName: t.procedure
    .input(type({ firstName: 'string', lastName: 'string' }))
    .output(FirstLastNameUSRaceEthnicityOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsRaceEthnicityBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code: t.procedure
    .input(type({ firstName: 'string', lastName: 'string', zip5Code: 'string' }))
    .output(FirstLastNameUSRaceEthnicityOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsZipRaceEthnicityBatch: t.procedure
    .input(BatchFirstLastNameGeoZippedInSchema)
    .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
