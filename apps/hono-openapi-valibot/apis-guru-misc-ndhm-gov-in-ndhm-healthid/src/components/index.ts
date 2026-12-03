import * as v from 'valibot'

export const AadharNumberRequestPayloadSchema = v.pipe(
  v.partial(v.object({ aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)) })),
  v.metadata({ ref: 'AadharNumberRequestPayload' }),
)

export type AadharNumberRequestPayload = v.InferOutput<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = v.pipe(
  v.partial(v.object({ aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)) })),
  v.metadata({ ref: 'AadharOtpGenerateRequestPayLoad' }),
)

export type AadharOtpGenerateRequestPayLoad = v.InferOutput<
  typeof AadharOtpGenerateRequestPayLoadSchema
>

export const AuthAccountAadhaarBioRequestSchema = v.pipe(
  v.partial(
    v.object({
      authType: v.picklist(['FINGERSCAN', 'IRIS', 'OTP']),
      bioType: v.string(),
      pid: v.string(),
      txnId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AuthAccountAadhaarBioRequest' }),
)

export type AuthAccountAadhaarBioRequest = v.InferOutput<typeof AuthAccountAadhaarBioRequestSchema>

export const AuthAccountAadhaarOTPRequestSchema = v.pipe(
  v.object({
    otp: v.pipe(v.string(), v.regex(/^([1-9][0-9]*)$/)),
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'AuthAccountAadhaarOTPRequest' }),
)

export type AuthAccountAadhaarOTPRequest = v.InferOutput<typeof AuthAccountAadhaarOTPRequestSchema>

export const AuthAccountMobileOTPRequestSchema = v.pipe(
  v.partial(v.object({ otp: v.string(), txnId: v.string() })),
  v.metadata({ ref: 'AuthAccountMobileOTPRequest' }),
)

export type AuthAccountMobileOTPRequest = v.InferOutput<typeof AuthAccountMobileOTPRequestSchema>

export const AuthAccountWithDemographicsRequestSchema = v.pipe(
  v.object({
    gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
    name: v.optional(v.string()),
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
  }),
  v.metadata({ ref: 'AuthAccountWithDemographicsRequest' }),
)

export type AuthAccountWithDemographicsRequest = v.InferOutput<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = v.pipe(
  v.object({
    authMethod: v.picklist([
      'AADHAAR_OTP',
      'MOBILE_OTP',
      'PASSWORD',
      'DEMOGRAPHICS',
      'AADHAAR_BIO',
    ]),
    healthid: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AuthInitRequest' }),
)

export type AuthInitRequest = v.InferOutput<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = v.pipe(
  v.partial(v.object({ healthid: v.string() })),
  v.metadata({ ref: 'AuthMobileOTPRequest' }),
)

export type AuthMobileOTPRequest = v.InferOutput<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = v.pipe(
  v.object({
    gender: v.optional(v.string()),
    healthId: v.optional(v.string()),
    name: v.optional(v.string()),
    token: v.optional(v.string()),
    txnId: v.string(),
    yearOfBirth: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AuthWithMobileTxnAndUserData' }),
)

export type AuthWithMobileTxnAndUserData = v.InferOutput<typeof AuthWithMobileTxnAndUserDataSchema>

export const AuthWithPasswordRequestSchema = v.pipe(
  v.object({
    password: v.string(),
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'AuthWithPasswordRequest' }),
)

export type AuthWithPasswordRequest = v.InferOutput<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = v.pipe(
  v.partial(
    v.object({
      benefitId: v.string(),
      benefitName: v.string(),
      description: v.string(),
      linkageDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      programName: v.string(),
      validity: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BenefitDTO' }),
)

export type BenefitDTO = v.InferOutput<typeof BenefitDTOSchema>

type FileType = {
  absolute?: boolean | undefined
  absoluteFile?: FileType | undefined
  absolutePath?: string | undefined
  canonicalFile?: FileType | undefined
  canonicalPath?: string | undefined
  directory?: boolean | undefined
  file?: boolean | undefined
  freeSpace?: number | undefined
  hidden?: boolean | undefined
  name?: string | undefined
  parent?: string | undefined
  parentFile?: FileType | undefined
  path?: string | undefined
  totalSpace?: number | undefined
  usableSpace?: number | undefined
}

export const FileSchema: v.GenericSchema<FileType> = v.pipe(
  v.partial(
    v.object({
      absolute: v.boolean(),
      absoluteFile: v.lazy(() => FileSchema),
      absolutePath: v.string(),
      canonicalFile: v.lazy(() => FileSchema),
      canonicalPath: v.string(),
      directory: v.boolean(),
      file: v.boolean(),
      freeSpace: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      hidden: v.boolean(),
      name: v.string(),
      parent: v.string(),
      parentFile: v.lazy(() => FileSchema),
      path: v.string(),
      totalSpace: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      usableSpace: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const InputStreamSchema = v.pipe(v.object({}), v.metadata({ ref: 'InputStream' }))

export type InputStream = v.InferOutput<typeof InputStreamSchema>

export const URISchema = v.pipe(
  v.partial(
    v.object({
      absolute: v.boolean(),
      authority: v.string(),
      fragment: v.string(),
      host: v.string(),
      opaque: v.boolean(),
      path: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      query: v.string(),
      rawAuthority: v.string(),
      rawFragment: v.string(),
      rawPath: v.string(),
      rawQuery: v.string(),
      rawSchemeSpecificPart: v.string(),
      rawUserInfo: v.string(),
      scheme: v.string(),
      schemeSpecificPart: v.string(),
      userInfo: v.string(),
    }),
  ),
  v.metadata({ ref: 'URI' }),
)

export type URI = v.InferOutput<typeof URISchema>

export const URLSchema = v.pipe(
  v.partial(
    v.object({
      authority: v.string(),
      content: v.partial(v.object({})),
      defaultPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      file: v.string(),
      host: v.string(),
      path: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      protocol: v.string(),
      query: v.string(),
      ref: v.string(),
      userInfo: v.string(),
    }),
  ),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const ByteArrayResourceSchema = v.pipe(
  v.partial(
    v.object({
      byteArray: v.pipe(
        v.string(),
        v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
      ),
      description: v.string(),
      file: FileSchema,
      filename: v.string(),
      inputStream: InputStreamSchema,
      open: v.boolean(),
      readable: v.boolean(),
      uri: URISchema,
      url: URLSchema,
    }),
  ),
  v.metadata({ ref: 'ByteArrayResource' }),
)

export type ByteArrayResource = v.InferOutput<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = v.pipe(
  v.partial(
    v.object({
      mobileNumber: v.string(),
      txnId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CovinTxnResponse' }),
)

export type CovinTxnResponse = v.InferOutput<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = v.pipe(
  v.object({
    address: v.optional(v.string()),
    dayOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|[12][0-9]|3[01])$/))),
    districtCode: v.optional(v.string()),
    email: v.optional(v.string()),
    firstName: v.optional(v.string()),
    gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
    healthId: v.optional(v.string()),
    lastName: v.optional(v.string()),
    middleName: v.optional(v.string()),
    monthOfBirth: v.optional(v.pipe(v.string(), v.regex(/^([1-9]|1[012])$/))),
    name: v.optional(v.string()),
    password: v.optional(v.string()),
    pincode: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    profilePhoto: v.optional(v.string()),
    restrictions: v.optional(v.string()),
    stateCode: v.optional(v.string()),
    subdistrictCode: v.optional(v.string()),
    token: v.optional(v.string()),
    townCode: v.optional(v.string()),
    txnId: v.string(),
    villageCode: v.optional(v.string()),
    wardCode: v.optional(v.string()),
    yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
  }),
  v.metadata({ ref: 'CreateAccountByVerifiedMobileRequest' }),
)

export type CreateAccountByVerifiedMobileRequest = v.InferOutput<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = v.pipe(
  v.partial(
    v.object({
      authMethods: v.array(
        v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
      ),
      dayOfBirth: v.string(),
      districtCode: v.string(),
      districtName: v.string(),
      email: v.string(),
      firstName: v.string(),
      gender: v.string(),
      healthId: v.string(),
      healthIdNumber: v.string(),
      kycPhoto: v.string(),
      lastName: v.string(),
      middleName: v.string(),
      mobile: v.string(),
      monthOfBirth: v.string(),
      name: v.string(),
      new: v.boolean(),
      stateCode: v.string(),
      stateName: v.string(),
      tags: v.record(v.string(), v.string()),
      token: v.string(),
      yearOfBirth: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateAccountJwtResponse' }),
)

export type CreateAccountJwtResponse = v.InferOutput<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      middleName: v.string(),
      mobile: v.string(),
      otp: v.string(),
      password: v.string(),
      profilePhoto: v.string(),
      restrictions: v.string(),
      txnId: v.string(),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateAccountWithAadhaarOtp' }),
)

export type CreateAccountWithAadhaarOtp = v.InferOutput<typeof CreateAccountWithAadhaarOtpSchema>

export const CreateAccountWithPreVerifiedAadhaarSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      firstName: v.string(),
      healthId: v.string(),
      lastName: v.string(),
      middleName: v.string(),
      password: v.string(),
      profilePhoto: v.string(),
      txnId: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateAccountWithPreVerifiedAadhaar' }),
)

export type CreateAccountWithPreVerifiedAadhaar = v.InferOutput<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = v.pipe(
  v.partial(
    v.object({
      aadharNumber: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
      autoGeneratedBenefitId: v.boolean(),
      benefitId: v.string(),
      benefitName: v.string(),
      consentHealthId: v.boolean(),
      dateOfBirth: v.string(),
      gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
      mobileNumber: v.string(),
      name: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateHIdDemoAuthRequest' }),
)

export type CreateHIdDemoAuthRequest = v.InferOutput<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = v.pipe(
  v.partial(
    v.object({
      autoGeneratedBenefitId: v.boolean(),
      benefitId: v.string(),
      benefitName: v.string(),
      consentHealthId: v.boolean(),
      mobileNumber: v.string(),
      otp: v.string(),
      txnId: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateHealthIdOptRequest' }),
)

export type CreateHealthIdOptRequest = v.InferOutput<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = v.pipe(
  v.partial(
    v.object({
      aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
      autoGeneratedBenefitId: v.boolean(),
      benefitId: v.string(),
      benefitName: v.string(),
      bioType: v.string(),
      consentHealthId: v.boolean(),
      mobileNumber: v.string(),
      pid: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateHidBiometricRequest' }),
)

export type CreateHidBiometricRequest = v.InferOutput<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = v.pipe(
  v.partial(
    v.object({
      autoGeneratedBenefitId: v.boolean(),
      benefitDocType: v.picklist([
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
      benefitId: v.string(),
      benefitName: v.string(),
      consentHealthId: v.boolean(),
      dateOfBirth: v.string(),
      docNumber: v.string(),
      fileType: v.string(),
      gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
      name: v.string(),
      otp: v.string(),
      txnId: v.string(),
      uploadedDoc: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateHidMobileRequest' }),
)

export type CreateHidMobileRequest = v.InferOutput<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = v.pipe(
  v.partial(
    v.object({
      aadharNumberOrUidToken: v.string(),
      autoGeneratedBenefitId: v.boolean(),
      benefitId: v.string(),
      benefitName: v.string(),
      consentHealthId: v.boolean(),
      dateOfBirth: v.string(),
      gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
      mobileNumber: v.string(),
      name: v.string(),
      stateCode: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateHidNotifyBenefitRequest' }),
)

export type CreateHidNotifyBenefitRequest = v.InferOutput<
  typeof CreateHidNotifyBenefitRequestSchema
>

export const DistrictDTOSchema = v.pipe(
  v.partial(v.object({ code: v.string(), name: v.string() })),
  v.metadata({ ref: 'DistrictDTO' }),
)

export type DistrictDTO = v.InferOutput<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = v.pipe(
  v.partial(v.object({ mobile: v.string(), txnId: v.string() })),
  v.metadata({ ref: 'GenerateMobileOTPForTxnRequest' }),
)

export type GenerateMobileOTPForTxnRequest = v.InferOutput<
  typeof GenerateMobileOTPForTxnRequestSchema
>

export const GenerateMobileOTPRequestSchema = v.pipe(
  v.partial(v.object({ mobile: v.string() })),
  v.metadata({ ref: 'GenerateMobileOTPRequest' }),
)

export type GenerateMobileOTPRequest = v.InferOutput<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = v.pipe(
  v.partial(v.object({ hfrUid: v.string(), password: v.string() })),
  v.metadata({ ref: 'HealthFacilityAuthenticationRequest' }),
)

export type HealthFacilityAuthenticationRequest = v.InferOutput<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = v.pipe(
  v.partial(v.object({ changePassword: v.boolean(), token: v.string() })),
  v.metadata({ ref: 'HealthFacilityAuthenticationResponse' }),
)

export type HealthFacilityAuthenticationResponse = v.InferOutput<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = v.pipe(
  v.partial(v.object({ hfrUid: v.string(), newPassword: v.string(), oldPassword: v.string() })),
  v.metadata({ ref: 'HealthFacilityChangedPasswordRequest' }),
)

export type HealthFacilityChangedPasswordRequest = v.InferOutput<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = v.pipe(
  v.partial(v.object({ hfrUid: v.string() })),
  v.metadata({ ref: 'HealthFacilityPasswordRequest' }),
)

export type HealthFacilityPasswordRequest = v.InferOutput<
  typeof HealthFacilityPasswordRequestSchema
>

export const HealthFacilityPasswordResponseSchema = v.pipe(
  v.partial(v.object({ password: v.string() })),
  v.metadata({ ref: 'HealthFacilityPasswordResponse' }),
)

export type HealthFacilityPasswordResponse = v.InferOutput<
  typeof HealthFacilityPasswordResponseSchema
>

export const HidBenefitDelinkRequestPayloadSchema = v.pipe(
  v.partial(v.object({ benefitName: v.string(), uidToken: v.string() })),
  v.metadata({ ref: 'HidBenefitDelinkRequestPayload' }),
)

export type HidBenefitDelinkRequestPayload = v.InferOutput<
  typeof HidBenefitDelinkRequestPayloadSchema
>

export const HidBenefitLinkedRequestPayloadSchema = v.pipe(
  v.partial(
    v.object({
      benefitId: v.string(),
      benefitName: v.string(),
      stateCode: v.string(),
      uidToken: v.string(),
      validity: v.string(),
    }),
  ),
  v.metadata({ ref: 'HidBenefitLinkedRequestPayload' }),
)

export type HidBenefitLinkedRequestPayload = v.InferOutput<
  typeof HidBenefitLinkedRequestPayloadSchema
>

export const HidBenefitLinkedResponsePayloadSchema = v.pipe(
  v.partial(v.object({ benefitName: v.string(), healthId: v.string(), status: v.string() })),
  v.metadata({ ref: 'HidBenefitLinkedResponsePayload' }),
)

export type HidBenefitLinkedResponsePayload = v.InferOutput<
  typeof HidBenefitLinkedResponsePayloadSchema
>

export const HidBenefitNameSearchRequestSchema = v.pipe(
  v.partial(v.object({ benefitId: v.string(), healthId: v.string() })),
  v.metadata({ ref: 'HidBenefitNameSearchRequest' }),
)

export type HidBenefitNameSearchRequest = v.InferOutput<typeof HidBenefitNameSearchRequestSchema>

export const HidBenefitRequestPayloadSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      authMethods: v.array(
        v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
      ),
      benefitId: v.string(),
      dayOfBirth: v.string(),
      districtCode: v.string(),
      districtName: v.string(),
      email: v.string(),
      firstName: v.string(),
      gender: v.string(),
      healthId: v.string(),
      healthIdNumber: v.string(),
      kycPhoto: v.string(),
      kycVerified: v.boolean(),
      lastName: v.string(),
      middleName: v.string(),
      mobile: v.string(),
      monthOfBirth: v.string(),
      name: v.string(),
      new: v.boolean(),
      pincode: v.string(),
      profilePhoto: v.string(),
      stateCode: v.string(),
      stateName: v.string(),
      status: v.string(),
      subDistrictCode: v.string(),
      subdistrictName: v.string(),
      tags: v.record(v.string(), v.string()),
      token: v.string(),
      townCode: v.string(),
      townName: v.string(),
      villageCode: v.string(),
      villageName: v.string(),
      wardCode: v.string(),
      wardName: v.string(),
      yearOfBirth: v.string(),
    }),
  ),
  v.metadata({ ref: 'HidBenefitRequestPayload' }),
)

export type HidBenefitRequestPayload = v.InferOutput<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = v.pipe(
  v.partial(
    v.object({
      benefitId: v.string(),
      benefitName: v.string(),
      healthIdNumber: v.string(),
      stateCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'HidBenefitSearchResponsePayload' }),
)

export type HidBenefitSearchResponsePayload = v.InferOutput<
  typeof HidBenefitSearchResponsePayloadSchema
>

export const HidChangePasswordRequestPayloadSchema = v.pipe(
  v.partial(v.object({ newPassword: v.string(), oldPassword: v.string() })),
  v.metadata({ ref: 'HidChangePasswordRequestPayload' }),
)

export type HidChangePasswordRequestPayload = v.InferOutput<
  typeof HidChangePasswordRequestPayloadSchema
>

export const HidOtpRequestPaylaodSchema = v.pipe(
  v.partial(v.object({ newPassword: v.string(), otp: v.string(), txnId: v.string() })),
  v.metadata({ ref: 'HidOtpRequestPaylaod' }),
)

export type HidOtpRequestPaylaod = v.InferOutput<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = v.pipe(
  v.partial(v.object({ healthIdNumber: v.string() })),
  v.metadata({ ref: 'HidStatusRequestPayload' }),
)

export type HidStatusRequestPayload = v.InferOutput<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      dayOfBirth: v.string(),
      districtCode: v.string(),
      email: v.string(),
      firstName: v.string(),
      healthId: v.string(),
      healthIdNumber: v.string(),
      lastName: v.string(),
      middleName: v.string(),
      monthOfBirth: v.string(),
      password: v.string(),
      pincode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      profilePhoto: v.string(),
      stateCode: v.string(),
      subdistrictCode: v.string(),
      townCode: v.string(),
      villageCode: v.string(),
      wardCode: v.string(),
      yearOfBirth: v.string(),
    }),
  ),
  v.metadata({ ref: 'HidUpdateAccountRequest' }),
)

export type HidUpdateAccountRequest = v.InferOutput<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = v.pipe(
  v.partial(v.object({ healthIdNumber: v.string(), mobile: v.string() })),
  v.metadata({ ref: 'HidUpdateMobiletRequest' }),
)

export type HidUpdateMobiletRequest = v.InferOutput<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = v.pipe(
  v.partial(v.object({ healthId: v.string(), password: v.string() })),
  v.metadata({ ref: 'JwtRequest' }),
)

export type JwtRequest = v.InferOutput<typeof JwtRequestSchema>

export const JwtResponseSchema = v.pipe(
  v.partial(v.object({ token: v.string() })),
  v.metadata({ ref: 'JwtResponse' }),
)

export type JwtResponse = v.InferOutput<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = v.pipe(
  v.partial(v.object({ token: v.string() })),
  v.metadata({ ref: 'MobileVerificationToken' }),
)

export type MobileVerificationToken = v.InferOutput<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = v.pipe(
  v.object({ txnId: v.string() }),
  v.metadata({ ref: 'ResendOTPRequest' }),
)

export type ResendOTPRequest = v.InferOutput<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.partial(v.object({})),
      statusCode: v.picklist([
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
      statusCodeValue: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponseEntity' }),
)

export type ResponseEntity = v.InferOutput<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = v.pipe(
  v.partial(v.object({ healthId: v.string(), healthIdNumber: v.string() })),
  v.metadata({ ref: 'RetrieveHealthIdPayloadResponse' }),
)

export type RetrieveHealthIdPayloadResponse = v.InferOutput<
  typeof RetrieveHealthIdPayloadResponseSchema
>

export const RetriveHealthIdMobilePayLoadSchema = v.pipe(
  v.object({
    dayOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|[12][0-9]|3[01])$/))),
    firstName: v.optional(v.string()),
    gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
    lastName: v.optional(v.string()),
    middleName: v.optional(v.string()),
    monthOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|1[012])$/))),
    name: v.optional(v.string()),
    otp: v.optional(v.string()),
    txnId: v.string(),
    yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
  }),
  v.metadata({ ref: 'RetriveHealthIdMobilePayLoad' }),
)

export type RetriveHealthIdMobilePayLoad = v.InferOutput<typeof RetriveHealthIdMobilePayLoadSchema>

export const SearchByHealthIdRequestSchema = v.pipe(
  v.partial(v.object({ healthId: v.string() })),
  v.metadata({ ref: 'SearchByHealthIdRequest' }),
)

export type SearchByHealthIdRequest = v.InferOutput<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = v.pipe(
  v.partial(
    v.object({ gender: v.string(), mobile: v.string(), name: v.string(), yearOfBirth: v.string() }),
  ),
  v.metadata({ ref: 'SearchByMobileRequest' }),
)

export type SearchByMobileRequest = v.InferOutput<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = v.pipe(
  v.partial(
    v.object({
      authMethods: v.array(
        v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
      ),
      healthId: v.string(),
      healthIdNumber: v.string(),
      name: v.string(),
      tags: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'SearchResponseSingle' }),
)

export type SearchResponseSingle = v.InferOutput<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = v.pipe(
  v.partial(
    v.object({ code: v.string(), districts: v.array(DistrictDTOSchema), name: v.string() }),
  ),
  v.metadata({ ref: 'StatesDTO' }),
)

export type StatesDTO = v.InferOutput<typeof StatesDTOSchema>

export const TagRequestSchema = v.pipe(
  v.partial(v.object({ healthId: v.string(), tags: v.record(v.string(), v.string()) })),
  v.metadata({ ref: 'TagRequest' }),
)

export type TagRequest = v.InferOutput<typeof TagRequestSchema>

export const TxnResponseSchema = v.pipe(
  v.partial(
    v.object({
      txnId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TxnResponse' }),
)

export type TxnResponse = v.InferOutput<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      dayOfBirth: v.string(),
      districtCode: v.string(),
      email: v.string(),
      firstName: v.string(),
      healthId: v.string(),
      lastName: v.string(),
      middleName: v.string(),
      monthOfBirth: v.string(),
      password: v.string(),
      pincode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      profilePhoto: v.string(),
      stateCode: v.string(),
      subdistrictCode: v.string(),
      townCode: v.string(),
      villageCode: v.string(),
      wardCode: v.string(),
      yearOfBirth: v.string(),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountRequest' }),
)

export type UpdateAccountRequest = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      authMethods: v.array(
        v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
      ),
      dayOfBirth: v.string(),
      districtCode: v.string(),
      districtName: v.string(),
      email: v.string(),
      firstName: v.string(),
      gender: v.string(),
      healthId: v.string(),
      healthIdNumber: v.string(),
      kycPhoto: v.string(),
      kycVerified: v.boolean(),
      lastName: v.string(),
      middleName: v.string(),
      mobile: v.string(),
      monthOfBirth: v.string(),
      name: v.string(),
      new: v.boolean(),
      pincode: v.string(),
      profilePhoto: v.string(),
      stateCode: v.string(),
      stateName: v.string(),
      subDistrictCode: v.string(),
      subdistrictName: v.string(),
      tags: v.record(v.string(), v.string()),
      townCode: v.string(),
      townName: v.string(),
      villageCode: v.string(),
      villageName: v.string(),
      wardCode: v.string(),
      wardName: v.string(),
      yearOfBirth: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserDTO' }),
)

export type UserDTO = v.InferOutput<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = v.pipe(
  v.partial(v.object({ authToken: v.string() })),
  v.metadata({ ref: 'ValidateTokenRequest' }),
)

export type ValidateTokenRequest = v.InferOutput<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = v.pipe(
  v.partial(v.object({ otp: v.string(), restrictions: v.string(), txnId: v.string() })),
  v.metadata({ ref: 'VerifyAadhaarOtp' }),
)

export type VerifyAadhaarOtp = v.InferOutput<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = v.pipe(
  v.partial(
    v.object({
      aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
      bioType: v.string(),
      pid: v.string(),
      restrictions: v.string(),
    }),
  ),
  v.metadata({ ref: 'VerifyAadhaarWithBio' }),
)

export type VerifyAadhaarWithBio = v.InferOutput<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = v.pipe(
  v.partial(v.object({ otp: v.string(), txnId: v.string() })),
  v.metadata({ ref: 'VerifyMobileRequest' }),
)

export type VerifyMobileRequest = v.InferOutput<typeof VerifyMobileRequestSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }
