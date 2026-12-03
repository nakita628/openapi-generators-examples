import { t, type UnwrapSchema } from 'elysia'

export const Api2Model = {
  anonymizeParams: t.Object({ source: t.String(), anonymized: t.Boolean(), token: t.String() }),
  castegroupIndianFullParams: t.Object({
    subDivisionIso31662: t.String(),
    personalNameFull: t.String(),
  }),
  chineseNameCandidatesParams: t.Object({
    chineseSurnameLatin: t.String(),
    chineseGivenNameLatin: t.String(),
  }),
  chineseNameGenderCandidatesParams: t.Object({
    chineseSurnameLatin: t.String(),
    chineseGivenNameLatin: t.String(),
    knownGender: t.String(),
  }),
  chineseNameMatchParams: t.Object({
    chineseSurnameLatin: t.String(),
    chineseGivenNameLatin: t.String(),
    chineseName: t.String(),
  }),
  corridorParams: t.Object({
    countryIso2From: t.String(),
    firstNameFrom: t.String(),
    lastNameFrom: t.String(),
    countryIso2To: t.String(),
    firstNameTo: t.String(),
    lastNameTo: t.String(),
  }),
  countryParams: t.Object({ personalNameFull: t.String() }),
  diasporaParams: t.Object({
    countryIso2: t.String(),
    firstName: t.String(),
    lastName: t.String(),
  }),
  genderParams: t.Object({ firstName: t.String() }),
  gender_1Params: t.Object({ firstName: t.String(), lastName: t.String() }),
  genderChineseNameParams: t.Object({ chineseName: t.String() }),
  genderChineseNamePinyinParams: t.Object({
    chineseSurnameLatin: t.String(),
    chineseGivenNameLatin: t.String(),
  }),
  genderFullParams: t.Object({ fullName: t.String() }),
  genderFullGeoParams: t.Object({ fullName: t.String(), countryIso2: t.String() }),
  genderGeoParams: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    countryIso2: t.String(),
  }),
  genderJapaneseNamePinyinParams: t.Object({
    japaneseSurname: t.String(),
    japaneseGivenName: t.String(),
  }),
  genderJapaneseNameFullParams: t.Object({ japaneseName: t.String() }),
  japaneseNameKanjiCandidatesParams: t.Object({
    japaneseSurnameLatin: t.String(),
    japaneseGivenNameLatin: t.String(),
  }),
  japaneseNameKanjiCandidates_1Params: t.Object({
    japaneseSurnameLatin: t.String(),
    japaneseGivenNameLatin: t.String(),
    knownGender: t.String(),
  }),
  japaneseNameLatinCandidatesParams: t.Object({
    japaneseSurnameKanji: t.String(),
    japaneseGivenNameKanji: t.String(),
  }),
  japaneseNameMatchParams: t.Object({
    japaneseSurnameLatin: t.String(),
    japaneseGivenNameLatin: t.String(),
    japaneseName: t.String(),
  }),
  japaneseNameMatchFeedbackLoopParams: t.Object({
    japaneseSurnameLatin: t.String(),
    japaneseGivenNameLatin: t.String(),
    japaneseName: t.String(),
  }),
  learnableParams: t.Object({ source: t.String(), learnable: t.Boolean(), token: t.String() }),
  nameTypeParams: t.Object({ properNoun: t.String() }),
  nameTypeGeoParams: t.Object({ properNoun: t.String(), countryIso2: t.String() }),
  originParams: t.Object({ firstName: t.String(), lastName: t.String() }),
  parseChineseNameParams: t.Object({ chineseName: t.String() }),
  parseJapaneseNameParams: t.Object({ japaneseName: t.String() }),
  parseNameParams: t.Object({ nameFull: t.String() }),
  parseNameGeoParams: t.Object({ nameFull: t.String(), countryIso2: t.String() }),
  phoneCodeParams: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    phoneNumber: t.String(),
  }),
  phoneCodeGeoParams: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    phoneNumber: t.String(),
    countryIso2: t.String(),
  }),
  phoneCodeGeoFeedbackLoopParams: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    phoneNumber: t.String(),
    phoneNumberE164: t.String(),
    countryIso2: t.String(),
  }),
  pinyinChineseNameParams: t.Object({ chineseName: t.String() }),
  religionFullParams: t.Object({
    countryIso2: t.String(),
    subDivisionIso31662: t.String(),
    personalNameFull: t.String(),
  }),
  religionParams: t.Object({ subDivisionIso31662: t.String(), personalNameFull: t.String() }),
  subclassificationParams: t.Object({
    countryIso2: t.String(),
    firstName: t.String(),
    lastName: t.String(),
  }),
  subclassificationIndianParams: t.Object({ firstName: t.String(), lastName: t.String() }),
  taxonomyClassesParams: t.Object({ classifierName: t.String() }),
  usRaceEthnicityParams: t.Object({ firstName: t.String(), lastName: t.String() }),
  usRaceEthnicityZIP5Params: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    zip5Code: t.String(),
  }),
} as const

export type Api2Model = { [k in keyof typeof Api2Model]: UnwrapSchema<(typeof Api2Model)[k]> }
