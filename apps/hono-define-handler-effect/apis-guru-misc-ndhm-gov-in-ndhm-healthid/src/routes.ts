import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AadharNumberRequestPayloadSchema = Schema.Struct({
  aadhaar: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{12}|\d{16})*$/))),
})

export type AadharNumberRequestPayload = Schema.Schema.Type<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = Schema.Struct({
  aadhaar: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{12}|\d{16})*$/))),
})

export type AadharOtpGenerateRequestPayLoad = Schema.Schema.Type<
  typeof AadharOtpGenerateRequestPayLoadSchema
>

export const AuthAccountAadhaarBioRequestSchema = Schema.Struct({
  authType: Schema.optionalKey(Schema.Literals(['FINGERSCAN', 'IRIS', 'OTP'])),
  bioType: Schema.optionalKey(Schema.String),
  pid: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type AuthAccountAadhaarBioRequest = Schema.Schema.Type<
  typeof AuthAccountAadhaarBioRequestSchema
>

export const AuthAccountAadhaarOTPRequestSchema = Schema.Struct({
  otp: Schema.String.check(Schema.isPattern(/^([1-9][0-9]*)$/)),
  txnId: Schema.String.check(Schema.isUUID()),
})

export type AuthAccountAadhaarOTPRequest = Schema.Schema.Type<
  typeof AuthAccountAadhaarOTPRequestSchema
>

export const AuthAccountMobileOTPRequestSchema = Schema.Struct({
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type AuthAccountMobileOTPRequest = Schema.Schema.Type<
  typeof AuthAccountMobileOTPRequestSchema
>

export const AuthAccountWithDemographicsRequestSchema = Schema.Struct({
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|O|U)$/))),
  name: Schema.optionalKey(Schema.String),
  txnId: Schema.String.check(Schema.isUUID()),
  yearOfBirth: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{4})$/))),
})

export type AuthAccountWithDemographicsRequest = Schema.Schema.Type<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = Schema.Struct({
  authMethod: Schema.Literals([
    'AADHAAR_OTP',
    'MOBILE_OTP',
    'PASSWORD',
    'DEMOGRAPHICS',
    'AADHAAR_BIO',
  ]),
  healthid: Schema.optionalKey(Schema.String),
})

export type AuthInitRequest = Schema.Schema.Type<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = Schema.Struct({
  healthid: Schema.optionalKey(Schema.String),
})

export type AuthMobileOTPRequest = Schema.Schema.Type<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = Schema.Struct({
  gender: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  txnId: Schema.String,
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type AuthWithMobileTxnAndUserData = Schema.Schema.Type<
  typeof AuthWithMobileTxnAndUserDataSchema
>

export const AuthWithPasswordRequestSchema = Schema.Struct({
  password: Schema.String,
  txnId: Schema.String.check(Schema.isUUID()),
})

export type AuthWithPasswordRequest = Schema.Schema.Type<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = Schema.Struct({
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  linkageDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  programName: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type BenefitDTO = Schema.Schema.Type<typeof BenefitDTOSchema>

type FileType = {
  absolute?: boolean
  absoluteFile?: FileType
  absolutePath?: string
  canonicalFile?: FileType
  canonicalPath?: string
  directory?: boolean
  file?: boolean
  freeSpace?: number
  hidden?: boolean
  name?: string
  parent?: string
  parentFile?: FileType
  path?: string
  totalSpace?: number
  usableSpace?: number
}

export const FileSchema: Schema.Codec<FileType, unknown> = Schema.Struct({
  absolute: Schema.optionalKey(Schema.Boolean),
  absoluteFile: Schema.optionalKey(Schema.suspend(() => FileSchema)),
  absolutePath: Schema.optionalKey(Schema.String),
  canonicalFile: Schema.optionalKey(Schema.suspend(() => FileSchema)),
  canonicalPath: Schema.optionalKey(Schema.String),
  directory: Schema.optionalKey(Schema.Boolean),
  file: Schema.optionalKey(Schema.Boolean),
  freeSpace: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hidden: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.String),
  parentFile: Schema.optionalKey(Schema.suspend(() => FileSchema)),
  path: Schema.optionalKey(Schema.String),
  totalSpace: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  usableSpace: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const InputStreamSchema = Schema.Struct({})

export type InputStream = Schema.Schema.Type<typeof InputStreamSchema>

export const URISchema = Schema.Struct({
  absolute: Schema.optionalKey(Schema.Boolean),
  authority: Schema.optionalKey(Schema.String),
  fragment: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  opaque: Schema.optionalKey(Schema.Boolean),
  path: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  query: Schema.optionalKey(Schema.String),
  rawAuthority: Schema.optionalKey(Schema.String),
  rawFragment: Schema.optionalKey(Schema.String),
  rawPath: Schema.optionalKey(Schema.String),
  rawQuery: Schema.optionalKey(Schema.String),
  rawSchemeSpecificPart: Schema.optionalKey(Schema.String),
  rawUserInfo: Schema.optionalKey(Schema.String),
  scheme: Schema.optionalKey(Schema.String),
  schemeSpecificPart: Schema.optionalKey(Schema.String),
  userInfo: Schema.optionalKey(Schema.String),
})

export type URI = Schema.Schema.Type<typeof URISchema>

export const URLSchema = Schema.Struct({
  authority: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.Struct({})),
  defaultPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  file: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  protocol: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  userInfo: Schema.optionalKey(Schema.String),
})

export type URL = Schema.Schema.Type<typeof URLSchema>

export const ByteArrayResourceSchema = Schema.Struct({
  byteArray: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(FileSchema),
  filename: Schema.optionalKey(Schema.String),
  inputStream: Schema.optionalKey(InputStreamSchema),
  open: Schema.optionalKey(Schema.Boolean),
  readable: Schema.optionalKey(Schema.Boolean),
  uri: Schema.optionalKey(URISchema),
  url: Schema.optionalKey(URLSchema),
})

export type ByteArrayResource = Schema.Schema.Type<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = Schema.Struct({
  mobileNumber: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type CovinTxnResponse = Schema.Schema.Type<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  dayOfBirth: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(0?[1-9]|[12][0-9]|3[01])$/)),
  ),
  districtCode: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|O|U)$/))),
  healthId: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^([1-9]|1[012])$/))),
  name: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  pincode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  profilePhoto: Schema.optionalKey(Schema.String),
  restrictions: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  subdistrictCode: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  townCode: Schema.optionalKey(Schema.String),
  txnId: Schema.String,
  villageCode: Schema.optionalKey(Schema.String),
  wardCode: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{4})$/))),
})

export type CreateAccountByVerifiedMobileRequest = Schema.Schema.Type<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = Schema.Struct({
  authMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
  ),
  dayOfBirth: Schema.optionalKey(Schema.String),
  districtCode: Schema.optionalKey(Schema.String),
  districtName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  kycPhoto: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  new: Schema.optionalKey(Schema.Boolean),
  stateCode: Schema.optionalKey(Schema.String),
  stateName: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  token: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type CreateAccountJwtResponse = Schema.Schema.Type<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  otp: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  profilePhoto: Schema.optionalKey(Schema.String),
  restrictions: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type CreateAccountWithAadhaarOtp = Schema.Schema.Type<
  typeof CreateAccountWithAadhaarOtpSchema
>

export const CreateAccountWithPreVerifiedAadhaarSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  profilePhoto: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type CreateAccountWithPreVerifiedAadhaar = Schema.Schema.Type<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = Schema.Struct({
  aadharNumber: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{12}|\d{16})*$/))),
  autoGeneratedBenefitId: Schema.optionalKey(Schema.Boolean),
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  consentHealthId: Schema.optionalKey(Schema.Boolean),
  dateOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|T)$/))),
  mobileNumber: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type CreateHIdDemoAuthRequest = Schema.Schema.Type<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = Schema.Struct({
  autoGeneratedBenefitId: Schema.optionalKey(Schema.Boolean),
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  consentHealthId: Schema.optionalKey(Schema.Boolean),
  mobileNumber: Schema.optionalKey(Schema.String),
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type CreateHealthIdOptRequest = Schema.Schema.Type<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = Schema.Struct({
  aadhaar: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{12}|\d{16})*$/))),
  autoGeneratedBenefitId: Schema.optionalKey(Schema.Boolean),
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  bioType: Schema.optionalKey(Schema.String),
  consentHealthId: Schema.optionalKey(Schema.Boolean),
  mobileNumber: Schema.optionalKey(Schema.String),
  pid: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type CreateHidBiometricRequest = Schema.Schema.Type<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = Schema.Struct({
  autoGeneratedBenefitId: Schema.optionalKey(Schema.Boolean),
  benefitDocType: Schema.optionalKey(
    Schema.Literals([
      'VOTER_ID_CARD',
      'RATION_CARD',
      'PAN_CARD',
      'DRIVING_LICENSE',
      'PENSIONER_PHOTO_CARD',
      'KISSAN_PHOTO_PASSBOOK',
      'FREEDOM_FIGHTER_PHOTO_CARD',
      'CERTIFICATE_IDENTIFY',
      'DISABILITY_ID_CARD',
      'MNREGA_JOB_CARD',
      'BIRTH_CERTIFICATE',
      'MARRIAGE_CERTIFICATE',
      'OTHER_GOVERNMENT_ID',
      'ADOPTION_CERTIFICATE',
    ]),
  ),
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  consentHealthId: Schema.optionalKey(Schema.Boolean),
  dateOfBirth: Schema.optionalKey(Schema.String),
  docNumber: Schema.optionalKey(Schema.String),
  fileType: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|T)$/))),
  name: Schema.optionalKey(Schema.String),
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
  uploadedDoc: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type CreateHidMobileRequest = Schema.Schema.Type<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = Schema.Struct({
  aadharNumberOrUidToken: Schema.optionalKey(Schema.String),
  autoGeneratedBenefitId: Schema.optionalKey(Schema.Boolean),
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  consentHealthId: Schema.optionalKey(Schema.Boolean),
  dateOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|T)$/))),
  mobileNumber: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type CreateHidNotifyBenefitRequest = Schema.Schema.Type<
  typeof CreateHidNotifyBenefitRequestSchema
>

export const DistrictDTOSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type DistrictDTO = Schema.Schema.Type<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = Schema.Struct({
  mobile: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type GenerateMobileOTPForTxnRequest = Schema.Schema.Type<
  typeof GenerateMobileOTPForTxnRequestSchema
>

export const GenerateMobileOTPRequestSchema = Schema.Struct({
  mobile: Schema.optionalKey(Schema.String),
})

export type GenerateMobileOTPRequest = Schema.Schema.Type<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = Schema.Struct({
  hfrUid: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
})

export type HealthFacilityAuthenticationRequest = Schema.Schema.Type<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = Schema.Struct({
  changePassword: Schema.optionalKey(Schema.Boolean),
  token: Schema.optionalKey(Schema.String),
})

export type HealthFacilityAuthenticationResponse = Schema.Schema.Type<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = Schema.Struct({
  hfrUid: Schema.optionalKey(Schema.String),
  newPassword: Schema.optionalKey(Schema.String),
  oldPassword: Schema.optionalKey(Schema.String),
})

export type HealthFacilityChangedPasswordRequest = Schema.Schema.Type<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = Schema.Struct({
  hfrUid: Schema.optionalKey(Schema.String),
})

export type HealthFacilityPasswordRequest = Schema.Schema.Type<
  typeof HealthFacilityPasswordRequestSchema
>

export const HealthFacilityPasswordResponseSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String),
})

export type HealthFacilityPasswordResponse = Schema.Schema.Type<
  typeof HealthFacilityPasswordResponseSchema
>

export const HidBenefitDelinkRequestPayloadSchema = Schema.Struct({
  benefitName: Schema.optionalKey(Schema.String),
  uidToken: Schema.optionalKey(Schema.String),
})

export type HidBenefitDelinkRequestPayload = Schema.Schema.Type<
  typeof HidBenefitDelinkRequestPayloadSchema
>

export const HidBenefitLinkedRequestPayloadSchema = Schema.Struct({
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  uidToken: Schema.optionalKey(Schema.String),
  validity: Schema.optionalKey(Schema.String),
})

export type HidBenefitLinkedRequestPayload = Schema.Schema.Type<
  typeof HidBenefitLinkedRequestPayloadSchema
>

export const HidBenefitLinkedResponsePayloadSchema = Schema.Struct({
  benefitName: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type HidBenefitLinkedResponsePayload = Schema.Schema.Type<
  typeof HidBenefitLinkedResponsePayloadSchema
>

export const HidBenefitNameSearchRequestSchema = Schema.Struct({
  benefitId: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
})

export type HidBenefitNameSearchRequest = Schema.Schema.Type<
  typeof HidBenefitNameSearchRequestSchema
>

export const HidBenefitRequestPayloadSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  authMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
  ),
  benefitId: Schema.optionalKey(Schema.String),
  dayOfBirth: Schema.optionalKey(Schema.String),
  districtCode: Schema.optionalKey(Schema.String),
  districtName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  kycPhoto: Schema.optionalKey(Schema.String),
  kycVerified: Schema.optionalKey(Schema.Boolean),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  new: Schema.optionalKey(Schema.Boolean),
  pincode: Schema.optionalKey(Schema.String),
  profilePhoto: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  stateName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  subDistrictCode: Schema.optionalKey(Schema.String),
  subdistrictName: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  token: Schema.optionalKey(Schema.String),
  townCode: Schema.optionalKey(Schema.String),
  townName: Schema.optionalKey(Schema.String),
  villageCode: Schema.optionalKey(Schema.String),
  villageName: Schema.optionalKey(Schema.String),
  wardCode: Schema.optionalKey(Schema.String),
  wardName: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type HidBenefitRequestPayload = Schema.Schema.Type<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = Schema.Struct({
  benefitId: Schema.optionalKey(Schema.String),
  benefitName: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
})

export type HidBenefitSearchResponsePayload = Schema.Schema.Type<
  typeof HidBenefitSearchResponsePayloadSchema
>

export const HidChangePasswordRequestPayloadSchema = Schema.Struct({
  newPassword: Schema.optionalKey(Schema.String),
  oldPassword: Schema.optionalKey(Schema.String),
})

export type HidChangePasswordRequestPayload = Schema.Schema.Type<
  typeof HidChangePasswordRequestPayloadSchema
>

export const HidOtpRequestPaylaodSchema = Schema.Struct({
  newPassword: Schema.optionalKey(Schema.String),
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type HidOtpRequestPaylaod = Schema.Schema.Type<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = Schema.Struct({
  healthIdNumber: Schema.optionalKey(Schema.String),
})

export type HidStatusRequestPayload = Schema.Schema.Type<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  dayOfBirth: Schema.optionalKey(Schema.String),
  districtCode: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  pincode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  profilePhoto: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  subdistrictCode: Schema.optionalKey(Schema.String),
  townCode: Schema.optionalKey(Schema.String),
  villageCode: Schema.optionalKey(Schema.String),
  wardCode: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type HidUpdateAccountRequest = Schema.Schema.Type<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = Schema.Struct({
  healthIdNumber: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
})

export type HidUpdateMobiletRequest = Schema.Schema.Type<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = Schema.Struct({
  healthId: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
})

export type JwtRequest = Schema.Schema.Type<typeof JwtRequestSchema>

export const JwtResponseSchema = Schema.Struct({ token: Schema.optionalKey(Schema.String) })

export type JwtResponse = Schema.Schema.Type<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
})

export type MobileVerificationToken = Schema.Schema.Type<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = Schema.Struct({ txnId: Schema.String })

export type ResendOTPRequest = Schema.Schema.Type<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = Schema.Struct({
  body: Schema.optionalKey(Schema.Struct({})),
  statusCode: Schema.optionalKey(
    Schema.Literals([
      '100 CONTINUE',
      '101 SWITCHING_PROTOCOLS',
      '102 PROCESSING',
      '103 CHECKPOINT',
      '200 OK',
      '201 CREATED',
      '202 ACCEPTED',
      '203 NON_AUTHORITATIVE_INFORMATION',
      '204 NO_CONTENT',
      '205 RESET_CONTENT',
      '206 PARTIAL_CONTENT',
      '207 MULTI_STATUS',
      '208 ALREADY_REPORTED',
      '226 IM_USED',
      '300 MULTIPLE_CHOICES',
      '301 MOVED_PERMANENTLY',
      '302 FOUND',
      '302 MOVED_TEMPORARILY',
      '303 SEE_OTHER',
      '304 NOT_MODIFIED',
      '305 USE_PROXY',
      '307 TEMPORARY_REDIRECT',
      '308 PERMANENT_REDIRECT',
      '400 BAD_REQUEST',
      '401 UNAUTHORIZED',
      '402 PAYMENT_REQUIRED',
      '403 FORBIDDEN',
      '404 NOT_FOUND',
      '405 METHOD_NOT_ALLOWED',
      '406 NOT_ACCEPTABLE',
      '407 PROXY_AUTHENTICATION_REQUIRED',
      '408 REQUEST_TIMEOUT',
      '409 CONFLICT',
      '410 GONE',
      '411 LENGTH_REQUIRED',
      '412 PRECONDITION_FAILED',
      '413 PAYLOAD_TOO_LARGE',
      '413 REQUEST_ENTITY_TOO_LARGE',
      '414 URI_TOO_LONG',
      '414 REQUEST_URI_TOO_LONG',
      '415 UNSUPPORTED_MEDIA_TYPE',
      '416 REQUESTED_RANGE_NOT_SATISFIABLE',
      '417 EXPECTATION_FAILED',
      '418 I_AM_A_TEAPOT',
      '419 INSUFFICIENT_SPACE_ON_RESOURCE',
      '420 METHOD_FAILURE',
      '421 DESTINATION_LOCKED',
      '422 UNPROCESSABLE_ENTITY',
      '423 LOCKED',
      '424 FAILED_DEPENDENCY',
      '426 UPGRADE_REQUIRED',
      '428 PRECONDITION_REQUIRED',
      '429 TOO_MANY_REQUESTS',
      '431 REQUEST_HEADER_FIELDS_TOO_LARGE',
      '451 UNAVAILABLE_FOR_LEGAL_REASONS',
      '500 INTERNAL_SERVER_ERROR',
      '501 NOT_IMPLEMENTED',
      '502 BAD_GATEWAY',
      '503 SERVICE_UNAVAILABLE',
      '504 GATEWAY_TIMEOUT',
      '505 HTTP_VERSION_NOT_SUPPORTED',
      '506 VARIANT_ALSO_NEGOTIATES',
      '507 INSUFFICIENT_STORAGE',
      '508 LOOP_DETECTED',
      '509 BANDWIDTH_LIMIT_EXCEEDED',
      '510 NOT_EXTENDED',
      '511 NETWORK_AUTHENTICATION_REQUIRED',
    ]),
  ),
  statusCodeValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ResponseEntity = Schema.Schema.Type<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = Schema.Struct({
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
})

export type RetrieveHealthIdPayloadResponse = Schema.Schema.Type<
  typeof RetrieveHealthIdPayloadResponseSchema
>

export const RetriveHealthIdMobilePayLoadSchema = Schema.Struct({
  dayOfBirth: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(0?[1-9]|[12][0-9]|3[01])$/)),
  ),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(M|F|O|U)$/))),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(0?[1-9]|1[012])$/))),
  name: Schema.optionalKey(Schema.String),
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.String,
  yearOfBirth: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{4})$/))),
})

export type RetriveHealthIdMobilePayLoad = Schema.Schema.Type<
  typeof RetriveHealthIdMobilePayLoadSchema
>

export const SearchByHealthIdRequestSchema = Schema.Struct({
  healthId: Schema.optionalKey(Schema.String),
})

export type SearchByHealthIdRequest = Schema.Schema.Type<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = Schema.Struct({
  gender: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type SearchByMobileRequest = Schema.Schema.Type<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = Schema.Struct({
  authMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
  ),
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type SearchResponseSingle = Schema.Schema.Type<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  districts: Schema.optionalKey(Schema.Array(DistrictDTOSchema)),
  name: Schema.optionalKey(Schema.String),
})

export type StatesDTO = Schema.Schema.Type<typeof StatesDTOSchema>

export const TagRequestSchema = Schema.Struct({
  healthId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type TagRequest = Schema.Schema.Type<typeof TagRequestSchema>

export const TxnResponseSchema = Schema.Struct({
  txnId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TxnResponse = Schema.Schema.Type<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  dayOfBirth: Schema.optionalKey(Schema.String),
  districtCode: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  pincode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  profilePhoto: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  subdistrictCode: Schema.optionalKey(Schema.String),
  townCode: Schema.optionalKey(Schema.String),
  villageCode: Schema.optionalKey(Schema.String),
  wardCode: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type UpdateAccountRequest = Schema.Schema.Type<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  authMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
  ),
  dayOfBirth: Schema.optionalKey(Schema.String),
  districtCode: Schema.optionalKey(Schema.String),
  districtName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  healthId: Schema.optionalKey(Schema.String),
  healthIdNumber: Schema.optionalKey(Schema.String),
  kycPhoto: Schema.optionalKey(Schema.String),
  kycVerified: Schema.optionalKey(Schema.Boolean),
  lastName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  monthOfBirth: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  new: Schema.optionalKey(Schema.Boolean),
  pincode: Schema.optionalKey(Schema.String),
  profilePhoto: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  stateName: Schema.optionalKey(Schema.String),
  subDistrictCode: Schema.optionalKey(Schema.String),
  subdistrictName: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  townCode: Schema.optionalKey(Schema.String),
  townName: Schema.optionalKey(Schema.String),
  villageCode: Schema.optionalKey(Schema.String),
  villageName: Schema.optionalKey(Schema.String),
  wardCode: Schema.optionalKey(Schema.String),
  wardName: Schema.optionalKey(Schema.String),
  yearOfBirth: Schema.optionalKey(Schema.String),
})

export type UserDTO = Schema.Schema.Type<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = Schema.Struct({
  authToken: Schema.optionalKey(Schema.String),
})

export type ValidateTokenRequest = Schema.Schema.Type<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = Schema.Struct({
  otp: Schema.optionalKey(Schema.String),
  restrictions: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type VerifyAadhaarOtp = Schema.Schema.Type<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = Schema.Struct({
  aadhaar: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(\d{12}|\d{16})*$/))),
  bioType: Schema.optionalKey(Schema.String),
  pid: Schema.optionalKey(Schema.String),
  restrictions: Schema.optionalKey(Schema.String),
})

export type VerifyAadhaarWithBio = Schema.Schema.Type<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = Schema.Struct({
  otp: Schema.optionalKey(Schema.String),
  txnId: Schema.optionalKey(Schema.String),
})

export type VerifyMobileRequest = Schema.Schema.Type<typeof VerifyMobileRequestSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }

export const postV1AccountAadhaarGenerateOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1AccountAadhaarVerifyOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema),
})

export const getV1AccountBenefitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1AccountChangePasswdByAadhaarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema),
})

export const postV1AccountChangePasswdByMobileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema),
})

export const getV1AccountChangePasswdGenerateAadhaarOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const getV1AccountChangePasswdGenerateMobileOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1AccountChangePasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(HidChangePasswordRequestPayloadSchema),
})

export const getV1AccountGetCardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const getV1AccountGetPngCardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const getV1AccountGetSvgCardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const getV1AccountProfileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1AccountProfileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAccountRequestSchema),
})

export const deleteV1AccountProfileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const getV1AccountQrCodeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1AccountTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ValidateTokenRequestSchema),
})

export const postV1AuthAuthPasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(JwtRequestSchema),
})

export const postV1AuthAuthWithMobileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthMobileOTPRequestSchema),
})

export const postV1AuthAuthWithMobileTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthWithMobileTxnAndUserDataSchema),
})

export const getV1AuthCertHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
})

export const postV1AuthConfirmWithAadhaarBioHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthAccountAadhaarBioRequestSchema),
})

export const postV1AuthConfirmWithAadhaarOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema),
})

export const postV1AuthConfirmWithDemographicsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthAccountWithDemographicsRequestSchema),
})

export const postV1AuthConfirmWithMobileOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthAccountMobileOTPRequestSchema),
})

export const postV1AuthConfirmWithPasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthWithPasswordRequestSchema),
})

export const postV1AuthInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthInitRequestSchema),
})

export const postV1AuthResendAuthOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResendOTPRequestSchema),
})

export const postV1ForgotHealthIdAadhaarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema),
})

export const postV1ForgotHealthIdAadhaarGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema),
})

export const postV1ForgotHealthIdMobileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RetriveHealthIdMobilePayLoadSchema),
})

export const postV1ForgotHealthIdMobileGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema),
})

export const getV1HaLgdDistrictsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ stateCode: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
})

export const getV1HaLgdStatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
})

export const getV1HaTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
})

export const postV1HaTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TagRequestSchema),
})

export const deleteV1HaTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
})

export const postV1HealthFacilityAuthenticateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HealthFacilityAuthenticationRequestSchema),
})

export const postV1HealthFacilityChangePasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HealthFacilityChangedPasswordRequestSchema),
})

export const postV1HealthFacilityCreateHealthIdWithPreVerifiedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema),
})

export const postV1HealthFacilityGeneratePasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema),
})

export const postV1HealthFacilityGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'x-token': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema),
})

export const getV1HealthFacilityGetSvgCardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
      'health-id': Schema.String,
      'x-token': Schema.String,
    }),
  ),
})

export const postV1HealthFacilityResetPasswordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema),
})

export const postV1HidBenefitAadhaarGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema),
})

export const postV1HidBenefitAadhaarVerifyAadharOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateHealthIdOptRequestSchema),
})

export const postV1HidBenefitAadhaarVerifyBioHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateHidBiometricRequestSchema),
})

export const postV1HidBenefitCreateHealthIdDemoAuthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateHIdDemoAuthRequestSchema),
})

export const postV1HidBenefitDelinkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidBenefitDelinkRequestPayloadSchema),
})

export const postV1HidBenefitLinkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidBenefitLinkedRequestPayloadSchema),
})

export const postV1HidBenefitMobileCreateHealthIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateHidMobileRequestSchema),
})

export const postV1HidBenefitMobileGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema),
})

export const postV1HidBenefitNotifyBenefitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateHidNotifyBenefitRequestSchema),
})

export const postV1HidBenefitSearchAadhaarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema),
})

export const postV1HidBenefitSearchHealthIdNumberHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidBenefitNameSearchRequestSchema),
})

export const postV1HidBenefitUpdateMobileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidUpdateMobiletRequestSchema),
})

export const postV1HidBenefitUpdateProfileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidUpdateAccountRequestSchema),
})

export const postV1HidBenefitUpdateStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HidStatusRequestPayloadSchema),
})

export const postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountWithAadhaarOtpSchema),
})

export const postV1RegistrationAadhaarCreateHealthIdWithPreVerifiedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema),
})

export const postV1RegistrationAadhaarGenerateMobileOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateMobileOTPForTxnRequestSchema),
})

export const postV1RegistrationAadhaarGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema),
})

export const postV1RegistrationAadhaarResendAadhaarOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResendOTPRequestSchema),
})

export const postV1RegistrationAadhaarSearchAadharHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema),
})

export const postV1RegistrationAadhaarVerifyBioHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyAadhaarWithBioSchema),
})

export const postV1RegistrationAadhaarVerifyMobileOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyMobileRequestSchema),
})

export const postV1RegistrationAadhaarVerifyOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema),
})

export const postV1RegistrationMobileCreateHealthIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountByVerifiedMobileRequestSchema),
})

export const postV1RegistrationMobileGenerateOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema),
})

export const postV1RegistrationMobileResendOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResendOTPRequestSchema),
})

export const postV1RegistrationMobileVerifyOtpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyMobileRequestSchema),
})

export const postV1SearchExistsByHealthIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema),
})

export const postV1SearchSearchByHealthIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema),
})

export const postV1SearchSearchByMobileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en-US')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchByMobileRequestSchema),
})
