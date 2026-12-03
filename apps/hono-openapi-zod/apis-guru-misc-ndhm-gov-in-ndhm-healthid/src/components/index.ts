import * as z from 'zod'

export const AadharNumberRequestPayloadSchema = z
  .object({
    aadhaar: z
      .string()
      .regex(/^(\d{12}|\d{16})*$/)
      .exactOptional(),
  })
  .meta({ ref: 'AadharNumberRequestPayload' })

export type AadharNumberRequestPayload = z.infer<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = z
  .object({
    aadhaar: z
      .string()
      .regex(/^(\d{12}|\d{16})*$/)
      .exactOptional(),
  })
  .meta({ ref: 'AadharOtpGenerateRequestPayLoad' })

export type AadharOtpGenerateRequestPayLoad = z.infer<typeof AadharOtpGenerateRequestPayLoadSchema>

export const AuthAccountAadhaarBioRequestSchema = z
  .object({
    authType: z.enum(['FINGERSCAN', 'IRIS', 'OTP']).exactOptional(),
    bioType: z.string().exactOptional(),
    pid: z.string().exactOptional(),
    txnId: z.uuid().exactOptional(),
  })
  .meta({ ref: 'AuthAccountAadhaarBioRequest' })

export type AuthAccountAadhaarBioRequest = z.infer<typeof AuthAccountAadhaarBioRequestSchema>

export const AuthAccountAadhaarOTPRequestSchema = z
  .object({ otp: z.string().regex(/^([1-9][0-9]*)$/), txnId: z.uuid() })
  .meta({ ref: 'AuthAccountAadhaarOTPRequest' })

export type AuthAccountAadhaarOTPRequest = z.infer<typeof AuthAccountAadhaarOTPRequestSchema>

export const AuthAccountMobileOTPRequestSchema = z
  .object({ otp: z.string().exactOptional(), txnId: z.string().exactOptional() })
  .meta({ ref: 'AuthAccountMobileOTPRequest' })

export type AuthAccountMobileOTPRequest = z.infer<typeof AuthAccountMobileOTPRequestSchema>

export const AuthAccountWithDemographicsRequestSchema = z
  .object({
    gender: z
      .string()
      .regex(/^(M|F|O|U)$/)
      .exactOptional(),
    name: z.string().exactOptional(),
    txnId: z.uuid(),
    yearOfBirth: z
      .string()
      .regex(/^(\d{4})$/)
      .exactOptional(),
  })
  .meta({ ref: 'AuthAccountWithDemographicsRequest' })

export type AuthAccountWithDemographicsRequest = z.infer<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = z
  .object({
    authMethod: z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    healthid: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthInitRequest' })

export type AuthInitRequest = z.infer<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = z
  .object({ healthid: z.string().exactOptional() })
  .meta({ ref: 'AuthMobileOTPRequest' })

export type AuthMobileOTPRequest = z.infer<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = z
  .object({
    gender: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    token: z.string().exactOptional(),
    txnId: z.string(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'AuthWithMobileTxnAndUserData' })

export type AuthWithMobileTxnAndUserData = z.infer<typeof AuthWithMobileTxnAndUserDataSchema>

export const AuthWithPasswordRequestSchema = z
  .object({ password: z.string(), txnId: z.uuid() })
  .meta({ ref: 'AuthWithPasswordRequest' })

export type AuthWithPasswordRequest = z.infer<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = z
  .object({
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    description: z.string().exactOptional(),
    linkageDate: z.iso.datetime({ offset: true }).exactOptional(),
    programName: z.string().exactOptional(),
    validity: z.iso.date().exactOptional(),
  })
  .meta({ ref: 'BenefitDTO' })

export type BenefitDTO = z.infer<typeof BenefitDTOSchema>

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

export const FileSchema: z.ZodType<FileType> = z
  .object({
    absolute: z.boolean().exactOptional(),
    absoluteFile: z.lazy(() => FileSchema).exactOptional(),
    absolutePath: z.string().exactOptional(),
    canonicalFile: z.lazy(() => FileSchema).exactOptional(),
    canonicalPath: z.string().exactOptional(),
    directory: z.boolean().exactOptional(),
    file: z.boolean().exactOptional(),
    freeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hidden: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    parentFile: z.lazy(() => FileSchema).exactOptional(),
    path: z.string().exactOptional(),
    totalSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    usableSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const InputStreamSchema = z.object({}).meta({ ref: 'InputStream' })

export type InputStream = z.infer<typeof InputStreamSchema>

export const URISchema = z
  .object({
    absolute: z.boolean().exactOptional(),
    authority: z.string().exactOptional(),
    fragment: z.string().exactOptional(),
    host: z.string().exactOptional(),
    opaque: z.boolean().exactOptional(),
    path: z.string().exactOptional(),
    port: z.int32().exactOptional(),
    query: z.string().exactOptional(),
    rawAuthority: z.string().exactOptional(),
    rawFragment: z.string().exactOptional(),
    rawPath: z.string().exactOptional(),
    rawQuery: z.string().exactOptional(),
    rawSchemeSpecificPart: z.string().exactOptional(),
    rawUserInfo: z.string().exactOptional(),
    scheme: z.string().exactOptional(),
    schemeSpecificPart: z.string().exactOptional(),
    userInfo: z.string().exactOptional(),
  })
  .meta({ ref: 'URI' })

export type URI = z.infer<typeof URISchema>

export const URLSchema = z
  .object({
    authority: z.string().exactOptional(),
    content: z.object({}).exactOptional(),
    defaultPort: z.int32().exactOptional(),
    file: z.string().exactOptional(),
    host: z.string().exactOptional(),
    path: z.string().exactOptional(),
    port: z.int32().exactOptional(),
    protocol: z.string().exactOptional(),
    query: z.string().exactOptional(),
    ref: z.string().exactOptional(),
    userInfo: z.string().exactOptional(),
  })
  .meta({ ref: 'URL' })

export type URL = z.infer<typeof URLSchema>

export const ByteArrayResourceSchema = z
  .object({
    byteArray: z
      .string()
      .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
      .exactOptional(),
    description: z.string().exactOptional(),
    file: FileSchema.exactOptional(),
    filename: z.string().exactOptional(),
    inputStream: InputStreamSchema.exactOptional(),
    open: z.boolean().exactOptional(),
    readable: z.boolean().exactOptional(),
    uri: URISchema.exactOptional(),
    url: URLSchema.exactOptional(),
  })
  .meta({ ref: 'ByteArrayResource' })

export type ByteArrayResource = z.infer<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = z
  .object({ mobileNumber: z.string().exactOptional(), txnId: z.uuid().exactOptional() })
  .meta({ ref: 'CovinTxnResponse' })

export type CovinTxnResponse = z.infer<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = z
  .object({
    address: z.string().exactOptional(),
    dayOfBirth: z
      .string()
      .regex(/^(0?[1-9]|[12][0-9]|3[01])$/)
      .exactOptional(),
    districtCode: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    gender: z
      .string()
      .regex(/^(M|F|O|U)$/)
      .exactOptional(),
    healthId: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    monthOfBirth: z
      .string()
      .regex(/^([1-9]|1[012])$/)
      .exactOptional(),
    name: z.string().exactOptional(),
    password: z.string().exactOptional(),
    pincode: z.int32().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    restrictions: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    subdistrictCode: z.string().exactOptional(),
    token: z.string().exactOptional(),
    townCode: z.string().exactOptional(),
    txnId: z.string(),
    villageCode: z.string().exactOptional(),
    wardCode: z.string().exactOptional(),
    yearOfBirth: z
      .string()
      .regex(/^(\d{4})$/)
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountByVerifiedMobileRequest' })

export type CreateAccountByVerifiedMobileRequest = z.infer<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = z
  .object({
    authMethods: z
      .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
      .exactOptional(),
    dayOfBirth: z.string().exactOptional(),
    districtCode: z.string().exactOptional(),
    districtName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    gender: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    kycPhoto: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    monthOfBirth: z.string().exactOptional(),
    name: z.string().exactOptional(),
    new: z.boolean().exactOptional(),
    stateCode: z.string().exactOptional(),
    stateName: z.string().exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
    token: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateAccountJwtResponse' })

export type CreateAccountJwtResponse = z.infer<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = z
  .object({
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    password: z.string().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    restrictions: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateAccountWithAadhaarOtp' })

export type CreateAccountWithAadhaarOtp = z.infer<typeof CreateAccountWithAadhaarOtpSchema>

export const CreateAccountWithPreVerifiedAadhaarSchema = z
  .object({
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    password: z.string().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateAccountWithPreVerifiedAadhaar' })

export type CreateAccountWithPreVerifiedAadhaar = z.infer<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = z
  .object({
    aadharNumber: z
      .string()
      .regex(/^(\d{12}|\d{16})*$/)
      .exactOptional(),
    autoGeneratedBenefitId: z.boolean().exactOptional(),
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    consentHealthId: z.boolean().exactOptional(),
    dateOfBirth: z.string().exactOptional(),
    gender: z
      .string()
      .regex(/^(M|F|T)$/)
      .exactOptional(),
    mobileNumber: z.string().exactOptional(),
    name: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateHIdDemoAuthRequest' })

export type CreateHIdDemoAuthRequest = z.infer<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = z
  .object({
    autoGeneratedBenefitId: z.boolean().exactOptional(),
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    consentHealthId: z.boolean().exactOptional(),
    mobileNumber: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateHealthIdOptRequest' })

export type CreateHealthIdOptRequest = z.infer<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = z
  .object({
    aadhaar: z
      .string()
      .regex(/^(\d{12}|\d{16})*$/)
      .exactOptional(),
    autoGeneratedBenefitId: z.boolean().exactOptional(),
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    bioType: z.string().exactOptional(),
    consentHealthId: z.boolean().exactOptional(),
    mobileNumber: z.string().exactOptional(),
    pid: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateHidBiometricRequest' })

export type CreateHidBiometricRequest = z.infer<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = z
  .object({
    autoGeneratedBenefitId: z.boolean().exactOptional(),
    benefitDocType: z
      .enum([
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
      ])
      .exactOptional(),
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    consentHealthId: z.boolean().exactOptional(),
    dateOfBirth: z.string().exactOptional(),
    docNumber: z.string().exactOptional(),
    fileType: z.string().exactOptional(),
    gender: z
      .string()
      .regex(/^(M|F|T)$/)
      .exactOptional(),
    name: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
    uploadedDoc: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateHidMobileRequest' })

export type CreateHidMobileRequest = z.infer<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = z
  .object({
    aadharNumberOrUidToken: z.string().exactOptional(),
    autoGeneratedBenefitId: z.boolean().exactOptional(),
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    consentHealthId: z.boolean().exactOptional(),
    dateOfBirth: z.string().exactOptional(),
    gender: z
      .string()
      .regex(/^(M|F|T)$/)
      .exactOptional(),
    mobileNumber: z.string().exactOptional(),
    name: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateHidNotifyBenefitRequest' })

export type CreateHidNotifyBenefitRequest = z.infer<typeof CreateHidNotifyBenefitRequestSchema>

export const DistrictDTOSchema = z
  .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'DistrictDTO' })

export type DistrictDTO = z.infer<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = z
  .object({ mobile: z.string().exactOptional(), txnId: z.string().exactOptional() })
  .meta({ ref: 'GenerateMobileOTPForTxnRequest' })

export type GenerateMobileOTPForTxnRequest = z.infer<typeof GenerateMobileOTPForTxnRequestSchema>

export const GenerateMobileOTPRequestSchema = z
  .object({ mobile: z.string().exactOptional() })
  .meta({ ref: 'GenerateMobileOTPRequest' })

export type GenerateMobileOTPRequest = z.infer<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = z
  .object({ hfrUid: z.string().exactOptional(), password: z.string().exactOptional() })
  .meta({ ref: 'HealthFacilityAuthenticationRequest' })

export type HealthFacilityAuthenticationRequest = z.infer<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = z
  .object({ changePassword: z.boolean().exactOptional(), token: z.string().exactOptional() })
  .meta({ ref: 'HealthFacilityAuthenticationResponse' })

export type HealthFacilityAuthenticationResponse = z.infer<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = z
  .object({
    hfrUid: z.string().exactOptional(),
    newPassword: z.string().exactOptional(),
    oldPassword: z.string().exactOptional(),
  })
  .meta({ ref: 'HealthFacilityChangedPasswordRequest' })

export type HealthFacilityChangedPasswordRequest = z.infer<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = z
  .object({ hfrUid: z.string().exactOptional() })
  .meta({ ref: 'HealthFacilityPasswordRequest' })

export type HealthFacilityPasswordRequest = z.infer<typeof HealthFacilityPasswordRequestSchema>

export const HealthFacilityPasswordResponseSchema = z
  .object({ password: z.string().exactOptional() })
  .meta({ ref: 'HealthFacilityPasswordResponse' })

export type HealthFacilityPasswordResponse = z.infer<typeof HealthFacilityPasswordResponseSchema>

export const HidBenefitDelinkRequestPayloadSchema = z
  .object({ benefitName: z.string().exactOptional(), uidToken: z.string().exactOptional() })
  .meta({ ref: 'HidBenefitDelinkRequestPayload' })

export type HidBenefitDelinkRequestPayload = z.infer<typeof HidBenefitDelinkRequestPayloadSchema>

export const HidBenefitLinkedRequestPayloadSchema = z
  .object({
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    uidToken: z.string().exactOptional(),
    validity: z.string().exactOptional(),
  })
  .meta({ ref: 'HidBenefitLinkedRequestPayload' })

export type HidBenefitLinkedRequestPayload = z.infer<typeof HidBenefitLinkedRequestPayloadSchema>

export const HidBenefitLinkedResponsePayloadSchema = z
  .object({
    benefitName: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ ref: 'HidBenefitLinkedResponsePayload' })

export type HidBenefitLinkedResponsePayload = z.infer<typeof HidBenefitLinkedResponsePayloadSchema>

export const HidBenefitNameSearchRequestSchema = z
  .object({ benefitId: z.string().exactOptional(), healthId: z.string().exactOptional() })
  .meta({ ref: 'HidBenefitNameSearchRequest' })

export type HidBenefitNameSearchRequest = z.infer<typeof HidBenefitNameSearchRequestSchema>

export const HidBenefitRequestPayloadSchema = z
  .object({
    address: z.string().exactOptional(),
    authMethods: z
      .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
      .exactOptional(),
    benefitId: z.string().exactOptional(),
    dayOfBirth: z.string().exactOptional(),
    districtCode: z.string().exactOptional(),
    districtName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    gender: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    kycPhoto: z.string().exactOptional(),
    kycVerified: z.boolean().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    monthOfBirth: z.string().exactOptional(),
    name: z.string().exactOptional(),
    new: z.boolean().exactOptional(),
    pincode: z.string().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    stateName: z.string().exactOptional(),
    status: z.string().exactOptional(),
    subDistrictCode: z.string().exactOptional(),
    subdistrictName: z.string().exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
    token: z.string().exactOptional(),
    townCode: z.string().exactOptional(),
    townName: z.string().exactOptional(),
    villageCode: z.string().exactOptional(),
    villageName: z.string().exactOptional(),
    wardCode: z.string().exactOptional(),
    wardName: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'HidBenefitRequestPayload' })

export type HidBenefitRequestPayload = z.infer<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = z
  .object({
    benefitId: z.string().exactOptional(),
    benefitName: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
  })
  .meta({ ref: 'HidBenefitSearchResponsePayload' })

export type HidBenefitSearchResponsePayload = z.infer<typeof HidBenefitSearchResponsePayloadSchema>

export const HidChangePasswordRequestPayloadSchema = z
  .object({ newPassword: z.string().exactOptional(), oldPassword: z.string().exactOptional() })
  .meta({ ref: 'HidChangePasswordRequestPayload' })

export type HidChangePasswordRequestPayload = z.infer<typeof HidChangePasswordRequestPayloadSchema>

export const HidOtpRequestPaylaodSchema = z
  .object({
    newPassword: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
  })
  .meta({ ref: 'HidOtpRequestPaylaod' })

export type HidOtpRequestPaylaod = z.infer<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = z
  .object({ healthIdNumber: z.string().exactOptional() })
  .meta({ ref: 'HidStatusRequestPayload' })

export type HidStatusRequestPayload = z.infer<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = z
  .object({
    address: z.string().exactOptional(),
    dayOfBirth: z.string().exactOptional(),
    districtCode: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    monthOfBirth: z.string().exactOptional(),
    password: z.string().exactOptional(),
    pincode: z.int32().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    subdistrictCode: z.string().exactOptional(),
    townCode: z.string().exactOptional(),
    villageCode: z.string().exactOptional(),
    wardCode: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'HidUpdateAccountRequest' })

export type HidUpdateAccountRequest = z.infer<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = z
  .object({ healthIdNumber: z.string().exactOptional(), mobile: z.string().exactOptional() })
  .meta({ ref: 'HidUpdateMobiletRequest' })

export type HidUpdateMobiletRequest = z.infer<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = z
  .object({ healthId: z.string().exactOptional(), password: z.string().exactOptional() })
  .meta({ ref: 'JwtRequest' })

export type JwtRequest = z.infer<typeof JwtRequestSchema>

export const JwtResponseSchema = z
  .object({ token: z.string().exactOptional() })
  .meta({ ref: 'JwtResponse' })

export type JwtResponse = z.infer<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = z
  .object({ token: z.string().exactOptional() })
  .meta({ ref: 'MobileVerificationToken' })

export type MobileVerificationToken = z.infer<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = z
  .object({ txnId: z.string() })
  .meta({ ref: 'ResendOTPRequest' })

export type ResendOTPRequest = z.infer<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = z
  .object({
    body: z.object({}).exactOptional(),
    statusCode: z
      .enum([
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
      ])
      .exactOptional(),
    statusCodeValue: z.int32().exactOptional(),
  })
  .meta({ ref: 'ResponseEntity' })

export type ResponseEntity = z.infer<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = z
  .object({ healthId: z.string().exactOptional(), healthIdNumber: z.string().exactOptional() })
  .meta({ ref: 'RetrieveHealthIdPayloadResponse' })

export type RetrieveHealthIdPayloadResponse = z.infer<typeof RetrieveHealthIdPayloadResponseSchema>

export const RetriveHealthIdMobilePayLoadSchema = z
  .object({
    dayOfBirth: z
      .string()
      .regex(/^(0?[1-9]|[12][0-9]|3[01])$/)
      .exactOptional(),
    firstName: z.string().exactOptional(),
    gender: z
      .string()
      .regex(/^(M|F|O|U)$/)
      .exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    monthOfBirth: z
      .string()
      .regex(/^(0?[1-9]|1[012])$/)
      .exactOptional(),
    name: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    txnId: z.string(),
    yearOfBirth: z
      .string()
      .regex(/^(\d{4})$/)
      .exactOptional(),
  })
  .meta({ ref: 'RetriveHealthIdMobilePayLoad' })

export type RetriveHealthIdMobilePayLoad = z.infer<typeof RetriveHealthIdMobilePayLoadSchema>

export const SearchByHealthIdRequestSchema = z
  .object({ healthId: z.string().exactOptional() })
  .meta({ ref: 'SearchByHealthIdRequest' })

export type SearchByHealthIdRequest = z.infer<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = z
  .object({
    gender: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    name: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'SearchByMobileRequest' })

export type SearchByMobileRequest = z.infer<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = z
  .object({
    authMethods: z
      .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
      .exactOptional(),
    healthId: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    name: z.string().exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'SearchResponseSingle' })

export type SearchResponseSingle = z.infer<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = z
  .object({
    code: z.string().exactOptional(),
    districts: z.array(DistrictDTOSchema).exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'StatesDTO' })

export type StatesDTO = z.infer<typeof StatesDTOSchema>

export const TagRequestSchema = z
  .object({
    healthId: z.string().exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'TagRequest' })

export type TagRequest = z.infer<typeof TagRequestSchema>

export const TxnResponseSchema = z
  .object({ txnId: z.uuid().exactOptional() })
  .meta({ ref: 'TxnResponse' })

export type TxnResponse = z.infer<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = z
  .object({
    address: z.string().exactOptional(),
    dayOfBirth: z.string().exactOptional(),
    districtCode: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    monthOfBirth: z.string().exactOptional(),
    password: z.string().exactOptional(),
    pincode: z.int32().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    subdistrictCode: z.string().exactOptional(),
    townCode: z.string().exactOptional(),
    villageCode: z.string().exactOptional(),
    wardCode: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'UpdateAccountRequest' })

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = z
  .object({
    address: z.string().exactOptional(),
    authMethods: z
      .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
      .exactOptional(),
    dayOfBirth: z.string().exactOptional(),
    districtCode: z.string().exactOptional(),
    districtName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    gender: z.string().exactOptional(),
    healthId: z.string().exactOptional(),
    healthIdNumber: z.string().exactOptional(),
    kycPhoto: z.string().exactOptional(),
    kycVerified: z.boolean().exactOptional(),
    lastName: z.string().exactOptional(),
    middleName: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    monthOfBirth: z.string().exactOptional(),
    name: z.string().exactOptional(),
    new: z.boolean().exactOptional(),
    pincode: z.string().exactOptional(),
    profilePhoto: z.string().exactOptional(),
    stateCode: z.string().exactOptional(),
    stateName: z.string().exactOptional(),
    subDistrictCode: z.string().exactOptional(),
    subdistrictName: z.string().exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
    townCode: z.string().exactOptional(),
    townName: z.string().exactOptional(),
    villageCode: z.string().exactOptional(),
    villageName: z.string().exactOptional(),
    wardCode: z.string().exactOptional(),
    wardName: z.string().exactOptional(),
    yearOfBirth: z.string().exactOptional(),
  })
  .meta({ ref: 'UserDTO' })

export type UserDTO = z.infer<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = z
  .object({ authToken: z.string().exactOptional() })
  .meta({ ref: 'ValidateTokenRequest' })

export type ValidateTokenRequest = z.infer<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = z
  .object({
    otp: z.string().exactOptional(),
    restrictions: z.string().exactOptional(),
    txnId: z.string().exactOptional(),
  })
  .meta({ ref: 'VerifyAadhaarOtp' })

export type VerifyAadhaarOtp = z.infer<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = z
  .object({
    aadhaar: z
      .string()
      .regex(/^(\d{12}|\d{16})*$/)
      .exactOptional(),
    bioType: z.string().exactOptional(),
    pid: z.string().exactOptional(),
    restrictions: z.string().exactOptional(),
  })
  .meta({ ref: 'VerifyAadhaarWithBio' })

export type VerifyAadhaarWithBio = z.infer<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = z
  .object({ otp: z.string().exactOptional(), txnId: z.string().exactOptional() })
  .meta({ ref: 'VerifyMobileRequest' })

export type VerifyMobileRequest = z.infer<typeof VerifyMobileRequestSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }
