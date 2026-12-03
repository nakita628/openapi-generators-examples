import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AadharNumberRequestPayloadSchema = type({
  'aadhaar?': type('string').and(/^(\d{12}|\d{16})*$/),
}).configure({ ref: 'AadharNumberRequestPayload' })

export type AadharNumberRequestPayload = typeof AadharNumberRequestPayloadSchema.infer

export const AadharOtpGenerateRequestPayLoadSchema = type({
  'aadhaar?': type('string').and(/^(\d{12}|\d{16})*$/),
}).configure({ ref: 'AadharOtpGenerateRequestPayLoad' })

export type AadharOtpGenerateRequestPayLoad = typeof AadharOtpGenerateRequestPayLoadSchema.infer

export const AuthAccountAadhaarBioRequestSchema = type({
  'authType?': "'FINGERSCAN' | 'IRIS' | 'OTP'",
  'bioType?': 'string',
  'pid?': 'string',
  'txnId?': 'string.uuid',
}).configure({ ref: 'AuthAccountAadhaarBioRequest' })

export type AuthAccountAadhaarBioRequest = typeof AuthAccountAadhaarBioRequestSchema.infer

export const AuthAccountAadhaarOTPRequestSchema = type({
  otp: type('string').and(/^([1-9][0-9]*)$/),
  txnId: 'string.uuid',
}).configure({ ref: 'AuthAccountAadhaarOTPRequest' })

export type AuthAccountAadhaarOTPRequest = typeof AuthAccountAadhaarOTPRequestSchema.infer

export const AuthAccountMobileOTPRequestSchema = type({
  'otp?': 'string',
  'txnId?': 'string',
}).configure({ ref: 'AuthAccountMobileOTPRequest' })

export type AuthAccountMobileOTPRequest = typeof AuthAccountMobileOTPRequestSchema.infer

export const AuthAccountWithDemographicsRequestSchema = type({
  'gender?': type('string').and(/^(M|F|O|U)$/),
  'name?': 'string',
  txnId: 'string.uuid',
  'yearOfBirth?': type('string').and(/^(\d{4})$/),
}).configure({ ref: 'AuthAccountWithDemographicsRequest' })

export type AuthAccountWithDemographicsRequest =
  typeof AuthAccountWithDemographicsRequestSchema.infer

export const AuthInitRequestSchema = type({
  authMethod: "'AADHAAR_OTP' | 'MOBILE_OTP' | 'PASSWORD' | 'DEMOGRAPHICS' | 'AADHAAR_BIO'",
  'healthid?': 'string',
}).configure({ ref: 'AuthInitRequest' })

export type AuthInitRequest = typeof AuthInitRequestSchema.infer

export const AuthMobileOTPRequestSchema = type({ 'healthid?': 'string' }).configure({
  ref: 'AuthMobileOTPRequest',
})

export type AuthMobileOTPRequest = typeof AuthMobileOTPRequestSchema.infer

export const AuthWithMobileTxnAndUserDataSchema = type({
  'gender?': 'string',
  'healthId?': 'string',
  'name?': 'string',
  'token?': 'string',
  txnId: 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'AuthWithMobileTxnAndUserData' })

export type AuthWithMobileTxnAndUserData = typeof AuthWithMobileTxnAndUserDataSchema.infer

export const AuthWithPasswordRequestSchema = type({
  password: 'string',
  txnId: 'string.uuid',
}).configure({ ref: 'AuthWithPasswordRequest' })

export type AuthWithPasswordRequest = typeof AuthWithPasswordRequestSchema.infer

export const BenefitDTOSchema = type({
  'benefitId?': 'string',
  'benefitName?': 'string',
  'description?': 'string',
  'linkageDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'programName?': 'string',
  'validity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'BenefitDTO' })

export type BenefitDTO = typeof BenefitDTOSchema.infer

export const FileSchema = scope({
  FileSchema: {
    'absolute?': 'boolean',
    'absoluteFile?': 'FileSchema',
    'absolutePath?': 'string',
    'canonicalFile?': 'FileSchema',
    'canonicalPath?': 'string',
    'directory?': 'boolean',
    'file?': 'boolean',
    'freeSpace?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'hidden?': 'boolean',
    'name?': 'string',
    'parent?': 'string',
    'parentFile?': 'FileSchema',
    'path?': 'string',
    'totalSpace?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'usableSpace?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  },
})
  .export()
  .FileSchema.configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const InputStreamSchema = type({}).configure({ ref: 'InputStream' })

export type InputStream = typeof InputStreamSchema.infer

export const URISchema = type({
  'absolute?': 'boolean',
  'authority?': 'string',
  'fragment?': 'string',
  'host?': 'string',
  'opaque?': 'boolean',
  'path?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'query?': 'string',
  'rawAuthority?': 'string',
  'rawFragment?': 'string',
  'rawPath?': 'string',
  'rawQuery?': 'string',
  'rawSchemeSpecificPart?': 'string',
  'rawUserInfo?': 'string',
  'scheme?': 'string',
  'schemeSpecificPart?': 'string',
  'userInfo?': 'string',
}).configure({ ref: 'URI' })

export type URI = typeof URISchema.infer

export const URLSchema = type({
  'authority?': 'string',
  'content?': type({}),
  'defaultPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'file?': 'string',
  'host?': 'string',
  'path?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'protocol?': 'string',
  'query?': 'string',
  'ref?': 'string',
  'userInfo?': 'string',
}).configure({ ref: 'URL' })

export type URL = typeof URLSchema.infer

export const ByteArrayResourceSchema = type({
  'byteArray?': type('string').and(
    /^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/,
  ),
  'description?': 'string',
  'file?': FileSchema,
  'filename?': 'string',
  'inputStream?': InputStreamSchema,
  'open?': 'boolean',
  'readable?': 'boolean',
  'uri?': URISchema,
  'url?': URLSchema,
}).configure({ ref: 'ByteArrayResource' })

export type ByteArrayResource = typeof ByteArrayResourceSchema.infer

export const CovinTxnResponseSchema = type({
  'mobileNumber?': 'string',
  'txnId?': 'string.uuid',
}).configure({ ref: 'CovinTxnResponse' })

export type CovinTxnResponse = typeof CovinTxnResponseSchema.infer

export const CreateAccountByVerifiedMobileRequestSchema = type({
  'address?': 'string',
  'dayOfBirth?': type('string').and(/^(0?[1-9]|[12][0-9]|3[01])$/),
  'districtCode?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'gender?': type('string').and(/^(M|F|O|U)$/),
  'healthId?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'monthOfBirth?': type('string').and(/^([1-9]|1[012])$/),
  'name?': 'string',
  'password?': 'string',
  'pincode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'profilePhoto?': 'string',
  'restrictions?': 'string',
  'stateCode?': 'string',
  'subdistrictCode?': 'string',
  'token?': 'string',
  'townCode?': 'string',
  txnId: 'string',
  'villageCode?': 'string',
  'wardCode?': 'string',
  'yearOfBirth?': type('string').and(/^(\d{4})$/),
}).configure({ ref: 'CreateAccountByVerifiedMobileRequest' })

export type CreateAccountByVerifiedMobileRequest =
  typeof CreateAccountByVerifiedMobileRequestSchema.infer

export const CreateAccountJwtResponseSchema = type({
  'authMethods?': type(
    "'AADHAAR_OTP' | 'MOBILE_OTP' | 'PASSWORD' | 'DEMOGRAPHICS' | 'AADHAAR_BIO'",
  ).array(),
  'dayOfBirth?': 'string',
  'districtCode?': 'string',
  'districtName?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'gender?': 'string',
  'healthId?': 'string',
  'healthIdNumber?': 'string',
  'kycPhoto?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'mobile?': 'string',
  'monthOfBirth?': 'string',
  'name?': 'string',
  'new?': 'boolean',
  'stateCode?': 'string',
  'stateName?': 'string',
  'tags?': type({ '[string]': 'string' }),
  'token?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'CreateAccountJwtResponse' })

export type CreateAccountJwtResponse = typeof CreateAccountJwtResponseSchema.infer

export const CreateAccountWithAadhaarOtpSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'mobile?': 'string',
  'otp?': 'string',
  'password?': 'string',
  'profilePhoto?': 'string',
  'restrictions?': 'string',
  'txnId?': 'string',
  'username?': 'string',
}).configure({ ref: 'CreateAccountWithAadhaarOtp' })

export type CreateAccountWithAadhaarOtp = typeof CreateAccountWithAadhaarOtpSchema.infer

export const CreateAccountWithPreVerifiedAadhaarSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'healthId?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'password?': 'string',
  'profilePhoto?': 'string',
  'txnId?': 'string',
}).configure({ ref: 'CreateAccountWithPreVerifiedAadhaar' })

export type CreateAccountWithPreVerifiedAadhaar =
  typeof CreateAccountWithPreVerifiedAadhaarSchema.infer

export const CreateHIdDemoAuthRequestSchema = type({
  'aadharNumber?': type('string').and(/^(\d{12}|\d{16})*$/),
  'autoGeneratedBenefitId?': 'boolean',
  'benefitId?': 'string',
  'benefitName?': 'string',
  'consentHealthId?': 'boolean',
  'dateOfBirth?': 'string',
  'gender?': type('string').and(/^(M|F|T)$/),
  'mobileNumber?': 'string',
  'name?': 'string',
  'validity?': 'string',
}).configure({ ref: 'CreateHIdDemoAuthRequest' })

export type CreateHIdDemoAuthRequest = typeof CreateHIdDemoAuthRequestSchema.infer

export const CreateHealthIdOptRequestSchema = type({
  'autoGeneratedBenefitId?': 'boolean',
  'benefitId?': 'string',
  'benefitName?': 'string',
  'consentHealthId?': 'boolean',
  'mobileNumber?': 'string',
  'otp?': 'string',
  'txnId?': 'string',
  'validity?': 'string',
}).configure({ ref: 'CreateHealthIdOptRequest' })

export type CreateHealthIdOptRequest = typeof CreateHealthIdOptRequestSchema.infer

export const CreateHidBiometricRequestSchema = type({
  'aadhaar?': type('string').and(/^(\d{12}|\d{16})*$/),
  'autoGeneratedBenefitId?': 'boolean',
  'benefitId?': 'string',
  'benefitName?': 'string',
  'bioType?': 'string',
  'consentHealthId?': 'boolean',
  'mobileNumber?': 'string',
  'pid?': 'string',
  'validity?': 'string',
}).configure({ ref: 'CreateHidBiometricRequest' })

export type CreateHidBiometricRequest = typeof CreateHidBiometricRequestSchema.infer

export const CreateHidMobileRequestSchema = type({
  'autoGeneratedBenefitId?': 'boolean',
  'benefitDocType?':
    "'VOTER_ID_CARD' | 'RATION_CARD' | 'PAN_CARD' | 'DRIVING_LICENSE' | 'PENSIONER_PHOTO_CARD' | 'KISSAN_PHOTO_PASSBOOK' | 'FREEDOM_FIGHTER_PHOTO_CARD' | 'CERTIFICATE_IDENTIFY' | 'DISABILITY_ID_CARD' | 'MNREGA_JOB_CARD' | 'BIRTH_CERTIFICATE' | 'MARRIAGE_CERTIFICATE' | 'OTHER_GOVERNMENT_ID' | 'ADOPTION_CERTIFICATE'",
  'benefitId?': 'string',
  'benefitName?': 'string',
  'consentHealthId?': 'boolean',
  'dateOfBirth?': 'string',
  'docNumber?': 'string',
  'fileType?': 'string',
  'gender?': type('string').and(/^(M|F|T)$/),
  'name?': 'string',
  'otp?': 'string',
  'txnId?': 'string',
  'uploadedDoc?': 'string',
  'validity?': 'string',
}).configure({ ref: 'CreateHidMobileRequest' })

export type CreateHidMobileRequest = typeof CreateHidMobileRequestSchema.infer

export const CreateHidNotifyBenefitRequestSchema = type({
  'aadharNumberOrUidToken?': 'string',
  'autoGeneratedBenefitId?': 'boolean',
  'benefitId?': 'string',
  'benefitName?': 'string',
  'consentHealthId?': 'boolean',
  'dateOfBirth?': 'string',
  'gender?': type('string').and(/^(M|F|T)$/),
  'mobileNumber?': 'string',
  'name?': 'string',
  'stateCode?': 'string',
  'validity?': 'string',
}).configure({ ref: 'CreateHidNotifyBenefitRequest' })

export type CreateHidNotifyBenefitRequest = typeof CreateHidNotifyBenefitRequestSchema.infer

export const DistrictDTOSchema = type({ 'code?': 'string', 'name?': 'string' }).configure({
  ref: 'DistrictDTO',
})

export type DistrictDTO = typeof DistrictDTOSchema.infer

export const GenerateMobileOTPForTxnRequestSchema = type({
  'mobile?': 'string',
  'txnId?': 'string',
}).configure({ ref: 'GenerateMobileOTPForTxnRequest' })

export type GenerateMobileOTPForTxnRequest = typeof GenerateMobileOTPForTxnRequestSchema.infer

export const GenerateMobileOTPRequestSchema = type({ 'mobile?': 'string' }).configure({
  ref: 'GenerateMobileOTPRequest',
})

export type GenerateMobileOTPRequest = typeof GenerateMobileOTPRequestSchema.infer

export const HealthFacilityAuthenticationRequestSchema = type({
  'hfrUid?': 'string',
  'password?': 'string',
}).configure({ ref: 'HealthFacilityAuthenticationRequest' })

export type HealthFacilityAuthenticationRequest =
  typeof HealthFacilityAuthenticationRequestSchema.infer

export const HealthFacilityAuthenticationResponseSchema = type({
  'changePassword?': 'boolean',
  'token?': 'string',
}).configure({ ref: 'HealthFacilityAuthenticationResponse' })

export type HealthFacilityAuthenticationResponse =
  typeof HealthFacilityAuthenticationResponseSchema.infer

export const HealthFacilityChangedPasswordRequestSchema = type({
  'hfrUid?': 'string',
  'newPassword?': 'string',
  'oldPassword?': 'string',
}).configure({ ref: 'HealthFacilityChangedPasswordRequest' })

export type HealthFacilityChangedPasswordRequest =
  typeof HealthFacilityChangedPasswordRequestSchema.infer

export const HealthFacilityPasswordRequestSchema = type({ 'hfrUid?': 'string' }).configure({
  ref: 'HealthFacilityPasswordRequest',
})

export type HealthFacilityPasswordRequest = typeof HealthFacilityPasswordRequestSchema.infer

export const HealthFacilityPasswordResponseSchema = type({ 'password?': 'string' }).configure({
  ref: 'HealthFacilityPasswordResponse',
})

export type HealthFacilityPasswordResponse = typeof HealthFacilityPasswordResponseSchema.infer

export const HidBenefitDelinkRequestPayloadSchema = type({
  'benefitName?': 'string',
  'uidToken?': 'string',
}).configure({ ref: 'HidBenefitDelinkRequestPayload' })

export type HidBenefitDelinkRequestPayload = typeof HidBenefitDelinkRequestPayloadSchema.infer

export const HidBenefitLinkedRequestPayloadSchema = type({
  'benefitId?': 'string',
  'benefitName?': 'string',
  'stateCode?': 'string',
  'uidToken?': 'string',
  'validity?': 'string',
}).configure({ ref: 'HidBenefitLinkedRequestPayload' })

export type HidBenefitLinkedRequestPayload = typeof HidBenefitLinkedRequestPayloadSchema.infer

export const HidBenefitLinkedResponsePayloadSchema = type({
  'benefitName?': 'string',
  'healthId?': 'string',
  'status?': 'string',
}).configure({ ref: 'HidBenefitLinkedResponsePayload' })

export type HidBenefitLinkedResponsePayload = typeof HidBenefitLinkedResponsePayloadSchema.infer

export const HidBenefitNameSearchRequestSchema = type({
  'benefitId?': 'string',
  'healthId?': 'string',
}).configure({ ref: 'HidBenefitNameSearchRequest' })

export type HidBenefitNameSearchRequest = typeof HidBenefitNameSearchRequestSchema.infer

export const HidBenefitRequestPayloadSchema = type({
  'address?': 'string',
  'authMethods?': type(
    "'AADHAAR_OTP' | 'MOBILE_OTP' | 'PASSWORD' | 'DEMOGRAPHICS' | 'AADHAAR_BIO'",
  ).array(),
  'benefitId?': 'string',
  'dayOfBirth?': 'string',
  'districtCode?': 'string',
  'districtName?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'gender?': 'string',
  'healthId?': 'string',
  'healthIdNumber?': 'string',
  'kycPhoto?': 'string',
  'kycVerified?': 'boolean',
  'lastName?': 'string',
  'middleName?': 'string',
  'mobile?': 'string',
  'monthOfBirth?': 'string',
  'name?': 'string',
  'new?': 'boolean',
  'pincode?': 'string',
  'profilePhoto?': 'string',
  'stateCode?': 'string',
  'stateName?': 'string',
  'status?': 'string',
  'subDistrictCode?': 'string',
  'subdistrictName?': 'string',
  'tags?': type({ '[string]': 'string' }),
  'token?': 'string',
  'townCode?': 'string',
  'townName?': 'string',
  'villageCode?': 'string',
  'villageName?': 'string',
  'wardCode?': 'string',
  'wardName?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'HidBenefitRequestPayload' })

export type HidBenefitRequestPayload = typeof HidBenefitRequestPayloadSchema.infer

export const HidBenefitSearchResponsePayloadSchema = type({
  'benefitId?': 'string',
  'benefitName?': 'string',
  'healthIdNumber?': 'string',
  'stateCode?': 'string',
}).configure({ ref: 'HidBenefitSearchResponsePayload' })

export type HidBenefitSearchResponsePayload = typeof HidBenefitSearchResponsePayloadSchema.infer

export const HidChangePasswordRequestPayloadSchema = type({
  'newPassword?': 'string',
  'oldPassword?': 'string',
}).configure({ ref: 'HidChangePasswordRequestPayload' })

export type HidChangePasswordRequestPayload = typeof HidChangePasswordRequestPayloadSchema.infer

export const HidOtpRequestPaylaodSchema = type({
  'newPassword?': 'string',
  'otp?': 'string',
  'txnId?': 'string',
}).configure({ ref: 'HidOtpRequestPaylaod' })

export type HidOtpRequestPaylaod = typeof HidOtpRequestPaylaodSchema.infer

export const HidStatusRequestPayloadSchema = type({ 'healthIdNumber?': 'string' }).configure({
  ref: 'HidStatusRequestPayload',
})

export type HidStatusRequestPayload = typeof HidStatusRequestPayloadSchema.infer

export const HidUpdateAccountRequestSchema = type({
  'address?': 'string',
  'dayOfBirth?': 'string',
  'districtCode?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'healthId?': 'string',
  'healthIdNumber?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'monthOfBirth?': 'string',
  'password?': 'string',
  'pincode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'profilePhoto?': 'string',
  'stateCode?': 'string',
  'subdistrictCode?': 'string',
  'townCode?': 'string',
  'villageCode?': 'string',
  'wardCode?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'HidUpdateAccountRequest' })

export type HidUpdateAccountRequest = typeof HidUpdateAccountRequestSchema.infer

export const HidUpdateMobiletRequestSchema = type({
  'healthIdNumber?': 'string',
  'mobile?': 'string',
}).configure({ ref: 'HidUpdateMobiletRequest' })

export type HidUpdateMobiletRequest = typeof HidUpdateMobiletRequestSchema.infer

export const JwtRequestSchema = type({ 'healthId?': 'string', 'password?': 'string' }).configure({
  ref: 'JwtRequest',
})

export type JwtRequest = typeof JwtRequestSchema.infer

export const JwtResponseSchema = type({ 'token?': 'string' }).configure({ ref: 'JwtResponse' })

export type JwtResponse = typeof JwtResponseSchema.infer

export const MobileVerificationTokenSchema = type({ 'token?': 'string' }).configure({
  ref: 'MobileVerificationToken',
})

export type MobileVerificationToken = typeof MobileVerificationTokenSchema.infer

export const ResendOTPRequestSchema = type({ txnId: 'string' }).configure({
  ref: 'ResendOTPRequest',
})

export type ResendOTPRequest = typeof ResendOTPRequestSchema.infer

export const ResponseEntitySchema = type({
  'body?': type({}),
  'statusCode?': type.enumerated(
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
  ),
  'statusCodeValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ResponseEntity' })

export type ResponseEntity = typeof ResponseEntitySchema.infer

export const RetrieveHealthIdPayloadResponseSchema = type({
  'healthId?': 'string',
  'healthIdNumber?': 'string',
}).configure({ ref: 'RetrieveHealthIdPayloadResponse' })

export type RetrieveHealthIdPayloadResponse = typeof RetrieveHealthIdPayloadResponseSchema.infer

export const RetriveHealthIdMobilePayLoadSchema = type({
  'dayOfBirth?': type('string').and(/^(0?[1-9]|[12][0-9]|3[01])$/),
  'firstName?': 'string',
  'gender?': type('string').and(/^(M|F|O|U)$/),
  'lastName?': 'string',
  'middleName?': 'string',
  'monthOfBirth?': type('string').and(/^(0?[1-9]|1[012])$/),
  'name?': 'string',
  'otp?': 'string',
  txnId: 'string',
  'yearOfBirth?': type('string').and(/^(\d{4})$/),
}).configure({ ref: 'RetriveHealthIdMobilePayLoad' })

export type RetriveHealthIdMobilePayLoad = typeof RetriveHealthIdMobilePayLoadSchema.infer

export const SearchByHealthIdRequestSchema = type({ 'healthId?': 'string' }).configure({
  ref: 'SearchByHealthIdRequest',
})

export type SearchByHealthIdRequest = typeof SearchByHealthIdRequestSchema.infer

export const SearchByMobileRequestSchema = type({
  'gender?': 'string',
  'mobile?': 'string',
  'name?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'SearchByMobileRequest' })

export type SearchByMobileRequest = typeof SearchByMobileRequestSchema.infer

export const SearchResponseSingleSchema = type({
  'authMethods?': type(
    "'AADHAAR_OTP' | 'MOBILE_OTP' | 'PASSWORD' | 'DEMOGRAPHICS' | 'AADHAAR_BIO'",
  ).array(),
  'healthId?': 'string',
  'healthIdNumber?': 'string',
  'name?': 'string',
  'tags?': type({ '[string]': 'string' }),
}).configure({ ref: 'SearchResponseSingle' })

export type SearchResponseSingle = typeof SearchResponseSingleSchema.infer

export const StatesDTOSchema = type({
  'code?': 'string',
  'districts?': type(DistrictDTOSchema).array(),
  'name?': 'string',
}).configure({ ref: 'StatesDTO' })

export type StatesDTO = typeof StatesDTOSchema.infer

export const TagRequestSchema = type({
  'healthId?': 'string',
  'tags?': type({ '[string]': 'string' }),
}).configure({ ref: 'TagRequest' })

export type TagRequest = typeof TagRequestSchema.infer

export const TxnResponseSchema = type({ 'txnId?': 'string.uuid' }).configure({ ref: 'TxnResponse' })

export type TxnResponse = typeof TxnResponseSchema.infer

export const UpdateAccountRequestSchema = type({
  'address?': 'string',
  'dayOfBirth?': 'string',
  'districtCode?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'healthId?': 'string',
  'lastName?': 'string',
  'middleName?': 'string',
  'monthOfBirth?': 'string',
  'password?': 'string',
  'pincode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'profilePhoto?': 'string',
  'stateCode?': 'string',
  'subdistrictCode?': 'string',
  'townCode?': 'string',
  'villageCode?': 'string',
  'wardCode?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'UpdateAccountRequest' })

export type UpdateAccountRequest = typeof UpdateAccountRequestSchema.infer

export const UserDTOSchema = type({
  'address?': 'string',
  'authMethods?': type(
    "'AADHAAR_OTP' | 'MOBILE_OTP' | 'PASSWORD' | 'DEMOGRAPHICS' | 'AADHAAR_BIO'",
  ).array(),
  'dayOfBirth?': 'string',
  'districtCode?': 'string',
  'districtName?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'gender?': 'string',
  'healthId?': 'string',
  'healthIdNumber?': 'string',
  'kycPhoto?': 'string',
  'kycVerified?': 'boolean',
  'lastName?': 'string',
  'middleName?': 'string',
  'mobile?': 'string',
  'monthOfBirth?': 'string',
  'name?': 'string',
  'new?': 'boolean',
  'pincode?': 'string',
  'profilePhoto?': 'string',
  'stateCode?': 'string',
  'stateName?': 'string',
  'subDistrictCode?': 'string',
  'subdistrictName?': 'string',
  'tags?': type({ '[string]': 'string' }),
  'townCode?': 'string',
  'townName?': 'string',
  'villageCode?': 'string',
  'villageName?': 'string',
  'wardCode?': 'string',
  'wardName?': 'string',
  'yearOfBirth?': 'string',
}).configure({ ref: 'UserDTO' })

export type UserDTO = typeof UserDTOSchema.infer

export const ValidateTokenRequestSchema = type({ 'authToken?': 'string' }).configure({
  ref: 'ValidateTokenRequest',
})

export type ValidateTokenRequest = typeof ValidateTokenRequestSchema.infer

export const VerifyAadhaarOtpSchema = type({
  'otp?': 'string',
  'restrictions?': 'string',
  'txnId?': 'string',
}).configure({ ref: 'VerifyAadhaarOtp' })

export type VerifyAadhaarOtp = typeof VerifyAadhaarOtpSchema.infer

export const VerifyAadhaarWithBioSchema = type({
  'aadhaar?': type('string').and(/^(\d{12}|\d{16})*$/),
  'bioType?': 'string',
  'pid?': 'string',
  'restrictions?': 'string',
}).configure({ ref: 'VerifyAadhaarWithBio' })

export type VerifyAadhaarWithBio = typeof VerifyAadhaarWithBioSchema.infer

export const VerifyMobileRequestSchema = type({ 'otp?': 'string', 'txnId?': 'string' }).configure({
  ref: 'VerifyMobileRequest',
})

export type VerifyMobileRequest = typeof VerifyMobileRequestSchema.infer

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }
