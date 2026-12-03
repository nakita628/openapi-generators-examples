import { Type, type Static } from 'typebox'

export const AadharNumberRequestPayloadSchema = Type.Object(
  { aadhaar: Type.Optional(Type.String({ pattern: '^(\\d{12}|\\d{16})*$' })) },
  { ref: 'AadharNumberRequestPayload' },
)

export type AadharNumberRequestPayload = Static<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = Type.Object(
  { aadhaar: Type.Optional(Type.String({ pattern: '^(\\d{12}|\\d{16})*$' })) },
  { ref: 'AadharOtpGenerateRequestPayLoad' },
)

export type AadharOtpGenerateRequestPayLoad = Static<typeof AadharOtpGenerateRequestPayLoadSchema>

export const AuthAccountAadhaarBioRequestSchema = Type.Object(
  {
    authType: Type.Optional(
      Type.Union([Type.Literal('FINGERSCAN'), Type.Literal('IRIS'), Type.Literal('OTP')]),
    ),
    bioType: Type.Optional(Type.String()),
    pid: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'AuthAccountAadhaarBioRequest' },
)

export type AuthAccountAadhaarBioRequest = Static<typeof AuthAccountAadhaarBioRequestSchema>

export const AuthAccountAadhaarOTPRequestSchema = Type.Object(
  { otp: Type.String({ pattern: '^([1-9][0-9]*)$' }), txnId: Type.String({ format: 'uuid' }) },
  { ref: 'AuthAccountAadhaarOTPRequest' },
)

export type AuthAccountAadhaarOTPRequest = Static<typeof AuthAccountAadhaarOTPRequestSchema>

export const AuthAccountMobileOTPRequestSchema = Type.Object(
  { otp: Type.Optional(Type.String()), txnId: Type.Optional(Type.String()) },
  { ref: 'AuthAccountMobileOTPRequest' },
)

export type AuthAccountMobileOTPRequest = Static<typeof AuthAccountMobileOTPRequestSchema>

export const AuthAccountWithDemographicsRequestSchema = Type.Object(
  {
    gender: Type.Optional(Type.String({ pattern: '^(M|F|O|U)$' })),
    name: Type.Optional(Type.String()),
    txnId: Type.String({ format: 'uuid' }),
    yearOfBirth: Type.Optional(Type.String({ pattern: '^(\\d{4})$' })),
  },
  { ref: 'AuthAccountWithDemographicsRequest' },
)

export type AuthAccountWithDemographicsRequest = Static<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = Type.Object(
  {
    authMethod: Type.Union([
      Type.Literal('AADHAAR_OTP'),
      Type.Literal('MOBILE_OTP'),
      Type.Literal('PASSWORD'),
      Type.Literal('DEMOGRAPHICS'),
      Type.Literal('AADHAAR_BIO'),
    ]),
    healthid: Type.Optional(Type.String()),
  },
  { ref: 'AuthInitRequest' },
)

export type AuthInitRequest = Static<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = Type.Object(
  { healthid: Type.Optional(Type.String()) },
  { ref: 'AuthMobileOTPRequest' },
)

export type AuthMobileOTPRequest = Static<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = Type.Object(
  {
    gender: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    txnId: Type.String(),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'AuthWithMobileTxnAndUserData' },
)

export type AuthWithMobileTxnAndUserData = Static<typeof AuthWithMobileTxnAndUserDataSchema>

export const AuthWithPasswordRequestSchema = Type.Object(
  { password: Type.String(), txnId: Type.String({ format: 'uuid' }) },
  { ref: 'AuthWithPasswordRequest' },
)

export type AuthWithPasswordRequest = Static<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = Type.Object(
  {
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    linkageDate: Type.Optional(Type.String({ format: 'date-time' })),
    programName: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'BenefitDTO' },
)

export type BenefitDTO = Static<typeof BenefitDTOSchema>

export const FileSchema = Type.Cyclic(
  {
    FileSchema: Type.Object({
      absolute: Type.Optional(Type.Boolean()),
      absoluteFile: Type.Optional(Type.Ref('FileSchema')),
      absolutePath: Type.Optional(Type.String()),
      canonicalFile: Type.Optional(Type.Ref('FileSchema')),
      canonicalPath: Type.Optional(Type.String()),
      directory: Type.Optional(Type.Boolean()),
      file: Type.Optional(Type.Boolean()),
      freeSpace: Type.Optional(Type.Integer()),
      hidden: Type.Optional(Type.Boolean()),
      name: Type.Optional(Type.String()),
      parent: Type.Optional(Type.String()),
      parentFile: Type.Optional(Type.Ref('FileSchema')),
      path: Type.Optional(Type.String()),
      totalSpace: Type.Optional(Type.Integer()),
      usableSpace: Type.Optional(Type.Integer()),
    }),
  },
  'FileSchema',
  { ref: 'File' },
)

export type File = Static<typeof FileSchema>

export const InputStreamSchema = Type.Object({}, { ref: 'InputStream' })

export type InputStream = Static<typeof InputStreamSchema>

export const URISchema = Type.Object(
  {
    absolute: Type.Optional(Type.Boolean()),
    authority: Type.Optional(Type.String()),
    fragment: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    opaque: Type.Optional(Type.Boolean()),
    path: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    query: Type.Optional(Type.String()),
    rawAuthority: Type.Optional(Type.String()),
    rawFragment: Type.Optional(Type.String()),
    rawPath: Type.Optional(Type.String()),
    rawQuery: Type.Optional(Type.String()),
    rawSchemeSpecificPart: Type.Optional(Type.String()),
    rawUserInfo: Type.Optional(Type.String()),
    scheme: Type.Optional(Type.String()),
    schemeSpecificPart: Type.Optional(Type.String()),
    userInfo: Type.Optional(Type.String()),
  },
  { ref: 'URI' },
)

export type URI = Static<typeof URISchema>

export const URLSchema = Type.Object(
  {
    authority: Type.Optional(Type.String()),
    content: Type.Optional(Type.Object({})),
    defaultPort: Type.Optional(Type.Integer()),
    file: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    ref: Type.Optional(Type.String()),
    userInfo: Type.Optional(Type.String()),
  },
  { ref: 'URL' },
)

export type URL = Static<typeof URLSchema>

export const ByteArrayResourceSchema = Type.Object(
  {
    byteArray: Type.Optional(
      Type.String({ pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$' }),
    ),
    description: Type.Optional(Type.String()),
    file: Type.Optional(FileSchema),
    filename: Type.Optional(Type.String()),
    inputStream: Type.Optional(InputStreamSchema),
    open: Type.Optional(Type.Boolean()),
    readable: Type.Optional(Type.Boolean()),
    uri: Type.Optional(URISchema),
    url: Type.Optional(URLSchema),
  },
  { ref: 'ByteArrayResource' },
)

export type ByteArrayResource = Static<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = Type.Object(
  {
    mobileNumber: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'CovinTxnResponse' },
)

export type CovinTxnResponse = Static<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    dayOfBirth: Type.Optional(Type.String({ pattern: '^(0?[1-9]|[12][0-9]|3[01])$' })),
    districtCode: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ pattern: '^(M|F|O|U)$' })),
    healthId: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String({ pattern: '^([1-9]|1[012])$' })),
    name: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    pincode: Type.Optional(Type.Integer()),
    profilePhoto: Type.Optional(Type.String()),
    restrictions: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    subdistrictCode: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    townCode: Type.Optional(Type.String()),
    txnId: Type.String(),
    villageCode: Type.Optional(Type.String()),
    wardCode: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String({ pattern: '^(\\d{4})$' })),
  },
  { ref: 'CreateAccountByVerifiedMobileRequest' },
)

export type CreateAccountByVerifiedMobileRequest = Static<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = Type.Object(
  {
    authMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AADHAAR_OTP'),
          Type.Literal('MOBILE_OTP'),
          Type.Literal('PASSWORD'),
          Type.Literal('DEMOGRAPHICS'),
          Type.Literal('AADHAAR_BIO'),
        ]),
      ),
    ),
    dayOfBirth: Type.Optional(Type.String()),
    districtCode: Type.Optional(Type.String()),
    districtName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    kycPhoto: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    new: Type.Optional(Type.Boolean()),
    stateCode: Type.Optional(Type.String()),
    stateName: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
    token: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'CreateAccountJwtResponse' },
)

export type CreateAccountJwtResponse = Static<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    otp: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    profilePhoto: Type.Optional(Type.String()),
    restrictions: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'CreateAccountWithAadhaarOtp' },
)

export type CreateAccountWithAadhaarOtp = Static<typeof CreateAccountWithAadhaarOtpSchema>

export const CreateAccountWithPreVerifiedAadhaarSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    profilePhoto: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
  },
  { ref: 'CreateAccountWithPreVerifiedAadhaar' },
)

export type CreateAccountWithPreVerifiedAadhaar = Static<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = Type.Object(
  {
    aadharNumber: Type.Optional(Type.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    autoGeneratedBenefitId: Type.Optional(Type.Boolean()),
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    consentHealthId: Type.Optional(Type.Boolean()),
    dateOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ pattern: '^(M|F|T)$' })),
    mobileNumber: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'CreateHIdDemoAuthRequest' },
)

export type CreateHIdDemoAuthRequest = Static<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = Type.Object(
  {
    autoGeneratedBenefitId: Type.Optional(Type.Boolean()),
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    consentHealthId: Type.Optional(Type.Boolean()),
    mobileNumber: Type.Optional(Type.String()),
    otp: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'CreateHealthIdOptRequest' },
)

export type CreateHealthIdOptRequest = Static<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = Type.Object(
  {
    aadhaar: Type.Optional(Type.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    autoGeneratedBenefitId: Type.Optional(Type.Boolean()),
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    bioType: Type.Optional(Type.String()),
    consentHealthId: Type.Optional(Type.Boolean()),
    mobileNumber: Type.Optional(Type.String()),
    pid: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'CreateHidBiometricRequest' },
)

export type CreateHidBiometricRequest = Static<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = Type.Object(
  {
    autoGeneratedBenefitId: Type.Optional(Type.Boolean()),
    benefitDocType: Type.Optional(
      Type.Union([
        Type.Literal('VOTER_ID_CARD'),
        Type.Literal('RATION_CARD'),
        Type.Literal('PAN_CARD'),
        Type.Literal('DRIVING_LICENSE'),
        Type.Literal('PENSIONER_PHOTO_CARD'),
        Type.Literal('KISSAN_PHOTO_PASSBOOK'),
        Type.Literal('FREEDOM_FIGHTER_PHOTO_CARD'),
        Type.Literal('CERTIFICATE_IDENTIFY'),
        Type.Literal('DISABILITY_ID_CARD'),
        Type.Literal('MNREGA_JOB_CARD'),
        Type.Literal('BIRTH_CERTIFICATE'),
        Type.Literal('MARRIAGE_CERTIFICATE'),
        Type.Literal('OTHER_GOVERNMENT_ID'),
        Type.Literal('ADOPTION_CERTIFICATE'),
      ]),
    ),
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    consentHealthId: Type.Optional(Type.Boolean()),
    dateOfBirth: Type.Optional(Type.String()),
    docNumber: Type.Optional(Type.String()),
    fileType: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ pattern: '^(M|F|T)$' })),
    name: Type.Optional(Type.String()),
    otp: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
    uploadedDoc: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'CreateHidMobileRequest' },
)

export type CreateHidMobileRequest = Static<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = Type.Object(
  {
    aadharNumberOrUidToken: Type.Optional(Type.String()),
    autoGeneratedBenefitId: Type.Optional(Type.Boolean()),
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    consentHealthId: Type.Optional(Type.Boolean()),
    dateOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ pattern: '^(M|F|T)$' })),
    mobileNumber: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'CreateHidNotifyBenefitRequest' },
)

export type CreateHidNotifyBenefitRequest = Static<typeof CreateHidNotifyBenefitRequestSchema>

export const DistrictDTOSchema = Type.Object(
  { code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'DistrictDTO' },
)

export type DistrictDTO = Static<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = Type.Object(
  { mobile: Type.Optional(Type.String()), txnId: Type.Optional(Type.String()) },
  { ref: 'GenerateMobileOTPForTxnRequest' },
)

export type GenerateMobileOTPForTxnRequest = Static<typeof GenerateMobileOTPForTxnRequestSchema>

export const GenerateMobileOTPRequestSchema = Type.Object(
  { mobile: Type.Optional(Type.String()) },
  { ref: 'GenerateMobileOTPRequest' },
)

export type GenerateMobileOTPRequest = Static<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = Type.Object(
  { hfrUid: Type.Optional(Type.String()), password: Type.Optional(Type.String()) },
  { ref: 'HealthFacilityAuthenticationRequest' },
)

export type HealthFacilityAuthenticationRequest = Static<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = Type.Object(
  { changePassword: Type.Optional(Type.Boolean()), token: Type.Optional(Type.String()) },
  { ref: 'HealthFacilityAuthenticationResponse' },
)

export type HealthFacilityAuthenticationResponse = Static<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = Type.Object(
  {
    hfrUid: Type.Optional(Type.String()),
    newPassword: Type.Optional(Type.String()),
    oldPassword: Type.Optional(Type.String()),
  },
  { ref: 'HealthFacilityChangedPasswordRequest' },
)

export type HealthFacilityChangedPasswordRequest = Static<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = Type.Object(
  { hfrUid: Type.Optional(Type.String()) },
  { ref: 'HealthFacilityPasswordRequest' },
)

export type HealthFacilityPasswordRequest = Static<typeof HealthFacilityPasswordRequestSchema>

export const HealthFacilityPasswordResponseSchema = Type.Object(
  { password: Type.Optional(Type.String()) },
  { ref: 'HealthFacilityPasswordResponse' },
)

export type HealthFacilityPasswordResponse = Static<typeof HealthFacilityPasswordResponseSchema>

export const HidBenefitDelinkRequestPayloadSchema = Type.Object(
  { benefitName: Type.Optional(Type.String()), uidToken: Type.Optional(Type.String()) },
  { ref: 'HidBenefitDelinkRequestPayload' },
)

export type HidBenefitDelinkRequestPayload = Static<typeof HidBenefitDelinkRequestPayloadSchema>

export const HidBenefitLinkedRequestPayloadSchema = Type.Object(
  {
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    uidToken: Type.Optional(Type.String()),
    validity: Type.Optional(Type.String()),
  },
  { ref: 'HidBenefitLinkedRequestPayload' },
)

export type HidBenefitLinkedRequestPayload = Static<typeof HidBenefitLinkedRequestPayloadSchema>

export const HidBenefitLinkedResponsePayloadSchema = Type.Object(
  {
    benefitName: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'HidBenefitLinkedResponsePayload' },
)

export type HidBenefitLinkedResponsePayload = Static<typeof HidBenefitLinkedResponsePayloadSchema>

export const HidBenefitNameSearchRequestSchema = Type.Object(
  { benefitId: Type.Optional(Type.String()), healthId: Type.Optional(Type.String()) },
  { ref: 'HidBenefitNameSearchRequest' },
)

export type HidBenefitNameSearchRequest = Static<typeof HidBenefitNameSearchRequestSchema>

export const HidBenefitRequestPayloadSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    authMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AADHAAR_OTP'),
          Type.Literal('MOBILE_OTP'),
          Type.Literal('PASSWORD'),
          Type.Literal('DEMOGRAPHICS'),
          Type.Literal('AADHAAR_BIO'),
        ]),
      ),
    ),
    benefitId: Type.Optional(Type.String()),
    dayOfBirth: Type.Optional(Type.String()),
    districtCode: Type.Optional(Type.String()),
    districtName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    kycPhoto: Type.Optional(Type.String()),
    kycVerified: Type.Optional(Type.Boolean()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    new: Type.Optional(Type.Boolean()),
    pincode: Type.Optional(Type.String()),
    profilePhoto: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    stateName: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    subDistrictCode: Type.Optional(Type.String()),
    subdistrictName: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
    token: Type.Optional(Type.String()),
    townCode: Type.Optional(Type.String()),
    townName: Type.Optional(Type.String()),
    villageCode: Type.Optional(Type.String()),
    villageName: Type.Optional(Type.String()),
    wardCode: Type.Optional(Type.String()),
    wardName: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'HidBenefitRequestPayload' },
)

export type HidBenefitRequestPayload = Static<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = Type.Object(
  {
    benefitId: Type.Optional(Type.String()),
    benefitName: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
  },
  { ref: 'HidBenefitSearchResponsePayload' },
)

export type HidBenefitSearchResponsePayload = Static<typeof HidBenefitSearchResponsePayloadSchema>

export const HidChangePasswordRequestPayloadSchema = Type.Object(
  { newPassword: Type.Optional(Type.String()), oldPassword: Type.Optional(Type.String()) },
  { ref: 'HidChangePasswordRequestPayload' },
)

export type HidChangePasswordRequestPayload = Static<typeof HidChangePasswordRequestPayloadSchema>

export const HidOtpRequestPaylaodSchema = Type.Object(
  {
    newPassword: Type.Optional(Type.String()),
    otp: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
  },
  { ref: 'HidOtpRequestPaylaod' },
)

export type HidOtpRequestPaylaod = Static<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = Type.Object(
  { healthIdNumber: Type.Optional(Type.String()) },
  { ref: 'HidStatusRequestPayload' },
)

export type HidStatusRequestPayload = Static<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    dayOfBirth: Type.Optional(Type.String()),
    districtCode: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    pincode: Type.Optional(Type.Integer()),
    profilePhoto: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    subdistrictCode: Type.Optional(Type.String()),
    townCode: Type.Optional(Type.String()),
    villageCode: Type.Optional(Type.String()),
    wardCode: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'HidUpdateAccountRequest' },
)

export type HidUpdateAccountRequest = Static<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = Type.Object(
  { healthIdNumber: Type.Optional(Type.String()), mobile: Type.Optional(Type.String()) },
  { ref: 'HidUpdateMobiletRequest' },
)

export type HidUpdateMobiletRequest = Static<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = Type.Object(
  { healthId: Type.Optional(Type.String()), password: Type.Optional(Type.String()) },
  { ref: 'JwtRequest' },
)

export type JwtRequest = Static<typeof JwtRequestSchema>

export const JwtResponseSchema = Type.Object(
  { token: Type.Optional(Type.String()) },
  { ref: 'JwtResponse' },
)

export type JwtResponse = Static<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = Type.Object(
  { token: Type.Optional(Type.String()) },
  { ref: 'MobileVerificationToken' },
)

export type MobileVerificationToken = Static<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = Type.Object(
  { txnId: Type.String() },
  { ref: 'ResendOTPRequest' },
)

export type ResendOTPRequest = Static<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = Type.Object(
  {
    body: Type.Optional(Type.Object({})),
    statusCode: Type.Optional(
      Type.Union([
        Type.Literal('100 CONTINUE'),
        Type.Literal('101 SWITCHING_PROTOCOLS'),
        Type.Literal('102 PROCESSING'),
        Type.Literal('103 CHECKPOINT'),
        Type.Literal('200 OK'),
        Type.Literal('201 CREATED'),
        Type.Literal('202 ACCEPTED'),
        Type.Literal('203 NON_AUTHORITATIVE_INFORMATION'),
        Type.Literal('204 NO_CONTENT'),
        Type.Literal('205 RESET_CONTENT'),
        Type.Literal('206 PARTIAL_CONTENT'),
        Type.Literal('207 MULTI_STATUS'),
        Type.Literal('208 ALREADY_REPORTED'),
        Type.Literal('226 IM_USED'),
        Type.Literal('300 MULTIPLE_CHOICES'),
        Type.Literal('301 MOVED_PERMANENTLY'),
        Type.Literal('302 FOUND'),
        Type.Literal('302 MOVED_TEMPORARILY'),
        Type.Literal('303 SEE_OTHER'),
        Type.Literal('304 NOT_MODIFIED'),
        Type.Literal('305 USE_PROXY'),
        Type.Literal('307 TEMPORARY_REDIRECT'),
        Type.Literal('308 PERMANENT_REDIRECT'),
        Type.Literal('400 BAD_REQUEST'),
        Type.Literal('401 UNAUTHORIZED'),
        Type.Literal('402 PAYMENT_REQUIRED'),
        Type.Literal('403 FORBIDDEN'),
        Type.Literal('404 NOT_FOUND'),
        Type.Literal('405 METHOD_NOT_ALLOWED'),
        Type.Literal('406 NOT_ACCEPTABLE'),
        Type.Literal('407 PROXY_AUTHENTICATION_REQUIRED'),
        Type.Literal('408 REQUEST_TIMEOUT'),
        Type.Literal('409 CONFLICT'),
        Type.Literal('410 GONE'),
        Type.Literal('411 LENGTH_REQUIRED'),
        Type.Literal('412 PRECONDITION_FAILED'),
        Type.Literal('413 PAYLOAD_TOO_LARGE'),
        Type.Literal('413 REQUEST_ENTITY_TOO_LARGE'),
        Type.Literal('414 URI_TOO_LONG'),
        Type.Literal('414 REQUEST_URI_TOO_LONG'),
        Type.Literal('415 UNSUPPORTED_MEDIA_TYPE'),
        Type.Literal('416 REQUESTED_RANGE_NOT_SATISFIABLE'),
        Type.Literal('417 EXPECTATION_FAILED'),
        Type.Literal('418 I_AM_A_TEAPOT'),
        Type.Literal('419 INSUFFICIENT_SPACE_ON_RESOURCE'),
        Type.Literal('420 METHOD_FAILURE'),
        Type.Literal('421 DESTINATION_LOCKED'),
        Type.Literal('422 UNPROCESSABLE_ENTITY'),
        Type.Literal('423 LOCKED'),
        Type.Literal('424 FAILED_DEPENDENCY'),
        Type.Literal('426 UPGRADE_REQUIRED'),
        Type.Literal('428 PRECONDITION_REQUIRED'),
        Type.Literal('429 TOO_MANY_REQUESTS'),
        Type.Literal('431 REQUEST_HEADER_FIELDS_TOO_LARGE'),
        Type.Literal('451 UNAVAILABLE_FOR_LEGAL_REASONS'),
        Type.Literal('500 INTERNAL_SERVER_ERROR'),
        Type.Literal('501 NOT_IMPLEMENTED'),
        Type.Literal('502 BAD_GATEWAY'),
        Type.Literal('503 SERVICE_UNAVAILABLE'),
        Type.Literal('504 GATEWAY_TIMEOUT'),
        Type.Literal('505 HTTP_VERSION_NOT_SUPPORTED'),
        Type.Literal('506 VARIANT_ALSO_NEGOTIATES'),
        Type.Literal('507 INSUFFICIENT_STORAGE'),
        Type.Literal('508 LOOP_DETECTED'),
        Type.Literal('509 BANDWIDTH_LIMIT_EXCEEDED'),
        Type.Literal('510 NOT_EXTENDED'),
        Type.Literal('511 NETWORK_AUTHENTICATION_REQUIRED'),
      ]),
    ),
    statusCodeValue: Type.Optional(Type.Integer()),
  },
  { ref: 'ResponseEntity' },
)

export type ResponseEntity = Static<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = Type.Object(
  { healthId: Type.Optional(Type.String()), healthIdNumber: Type.Optional(Type.String()) },
  { ref: 'RetrieveHealthIdPayloadResponse' },
)

export type RetrieveHealthIdPayloadResponse = Static<typeof RetrieveHealthIdPayloadResponseSchema>

export const RetriveHealthIdMobilePayLoadSchema = Type.Object(
  {
    dayOfBirth: Type.Optional(Type.String({ pattern: '^(0?[1-9]|[12][0-9]|3[01])$' })),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ pattern: '^(M|F|O|U)$' })),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String({ pattern: '^(0?[1-9]|1[012])$' })),
    name: Type.Optional(Type.String()),
    otp: Type.Optional(Type.String()),
    txnId: Type.String(),
    yearOfBirth: Type.Optional(Type.String({ pattern: '^(\\d{4})$' })),
  },
  { ref: 'RetriveHealthIdMobilePayLoad' },
)

export type RetriveHealthIdMobilePayLoad = Static<typeof RetriveHealthIdMobilePayLoadSchema>

export const SearchByHealthIdRequestSchema = Type.Object(
  { healthId: Type.Optional(Type.String()) },
  { ref: 'SearchByHealthIdRequest' },
)

export type SearchByHealthIdRequest = Static<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = Type.Object(
  {
    gender: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'SearchByMobileRequest' },
)

export type SearchByMobileRequest = Static<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = Type.Object(
  {
    authMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AADHAAR_OTP'),
          Type.Literal('MOBILE_OTP'),
          Type.Literal('PASSWORD'),
          Type.Literal('DEMOGRAPHICS'),
          Type.Literal('AADHAAR_BIO'),
        ]),
      ),
    ),
    healthId: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'SearchResponseSingle' },
)

export type SearchResponseSingle = Static<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    districts: Type.Optional(Type.Array(DistrictDTOSchema)),
    name: Type.Optional(Type.String()),
  },
  { ref: 'StatesDTO' },
)

export type StatesDTO = Static<typeof StatesDTOSchema>

export const TagRequestSchema = Type.Object(
  {
    healthId: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'TagRequest' },
)

export type TagRequest = Static<typeof TagRequestSchema>

export const TxnResponseSchema = Type.Object(
  { txnId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TxnResponse' },
)

export type TxnResponse = Static<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    dayOfBirth: Type.Optional(Type.String()),
    districtCode: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    pincode: Type.Optional(Type.Integer()),
    profilePhoto: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    subdistrictCode: Type.Optional(Type.String()),
    townCode: Type.Optional(Type.String()),
    villageCode: Type.Optional(Type.String()),
    wardCode: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'UpdateAccountRequest' },
)

export type UpdateAccountRequest = Static<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    authMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AADHAAR_OTP'),
          Type.Literal('MOBILE_OTP'),
          Type.Literal('PASSWORD'),
          Type.Literal('DEMOGRAPHICS'),
          Type.Literal('AADHAAR_BIO'),
        ]),
      ),
    ),
    dayOfBirth: Type.Optional(Type.String()),
    districtCode: Type.Optional(Type.String()),
    districtName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    healthId: Type.Optional(Type.String()),
    healthIdNumber: Type.Optional(Type.String()),
    kycPhoto: Type.Optional(Type.String()),
    kycVerified: Type.Optional(Type.Boolean()),
    lastName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    monthOfBirth: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    new: Type.Optional(Type.Boolean()),
    pincode: Type.Optional(Type.String()),
    profilePhoto: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    stateName: Type.Optional(Type.String()),
    subDistrictCode: Type.Optional(Type.String()),
    subdistrictName: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
    townCode: Type.Optional(Type.String()),
    townName: Type.Optional(Type.String()),
    villageCode: Type.Optional(Type.String()),
    villageName: Type.Optional(Type.String()),
    wardCode: Type.Optional(Type.String()),
    wardName: Type.Optional(Type.String()),
    yearOfBirth: Type.Optional(Type.String()),
  },
  { ref: 'UserDTO' },
)

export type UserDTO = Static<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = Type.Object(
  { authToken: Type.Optional(Type.String()) },
  { ref: 'ValidateTokenRequest' },
)

export type ValidateTokenRequest = Static<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = Type.Object(
  {
    otp: Type.Optional(Type.String()),
    restrictions: Type.Optional(Type.String()),
    txnId: Type.Optional(Type.String()),
  },
  { ref: 'VerifyAadhaarOtp' },
)

export type VerifyAadhaarOtp = Static<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = Type.Object(
  {
    aadhaar: Type.Optional(Type.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    bioType: Type.Optional(Type.String()),
    pid: Type.Optional(Type.String()),
    restrictions: Type.Optional(Type.String()),
  },
  { ref: 'VerifyAadhaarWithBio' },
)

export type VerifyAadhaarWithBio = Static<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = Type.Object(
  { otp: Type.Optional(Type.String()), txnId: Type.Optional(Type.String()) },
  { ref: 'VerifyMobileRequest' },
)

export type VerifyMobileRequest = Static<typeof VerifyMobileRequestSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }
