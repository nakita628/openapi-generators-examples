import { t } from 'elysia'

export const AadharNumberRequestPayloadSchema = t.Object(
  { aadhaar: t.Optional(t.String({ pattern: '^(\\d{12}|\\d{16})*$' })) },
  { title: 'AadharNumberRequestPayload' },
)

export const AadharOtpGenerateRequestPayLoadSchema = t.Object(
  { aadhaar: t.Optional(t.String({ pattern: '^(\\d{12}|\\d{16})*$' })) },
  { title: 'AadharOtpGenerateRequestPayLoad' },
)

export const AuthAccountAadhaarBioRequestSchema = t.Object(
  {
    authType: t.Optional(t.UnionEnum(['FINGERSCAN', 'IRIS', 'OTP'], { default: undefined })),
    bioType: t.Optional(t.String()),
    pid: t.Optional(t.String()),
    txnId: t.Optional(t.String({ format: 'uuid' })),
  },
  { title: 'AuthAccountAadhaarBioRequest' },
)

export const AuthAccountAadhaarOTPRequestSchema = t.Object(
  { otp: t.String({ pattern: '^([1-9][0-9]*)$' }), txnId: t.String({ format: 'uuid' }) },
  { title: 'AuthAccountAadhaarOTPRequest' },
)

export const AuthAccountMobileOTPRequestSchema = t.Object(
  { otp: t.Optional(t.String()), txnId: t.Optional(t.String()) },
  { title: 'AuthAccountMobileOTPRequest' },
)

export const AuthAccountWithDemographicsRequestSchema = t.Object(
  {
    gender: t.Optional(t.String({ pattern: '^(M|F|O|U)$' })),
    name: t.Optional(t.String()),
    txnId: t.String({ format: 'uuid' }),
    yearOfBirth: t.Optional(t.String({ pattern: '^(\\d{4})$' })),
  },
  { title: 'AuthAccountWithDemographicsRequest' },
)

export const AuthInitRequestSchema = t.Object(
  {
    authMethod: t.UnionEnum(
      ['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO'],
      { default: undefined },
    ),
    healthid: t.Optional(t.String()),
  },
  { title: 'AuthInitRequest' },
)

export const AuthMobileOTPRequestSchema = t.Object(
  { healthid: t.Optional(t.String()) },
  { title: 'AuthMobileOTPRequest' },
)

export const AuthWithMobileTxnAndUserDataSchema = t.Object(
  {
    gender: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    name: t.Optional(t.String()),
    token: t.Optional(t.String()),
    txnId: t.String(),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'AuthWithMobileTxnAndUserData' },
)

export const AuthWithPasswordRequestSchema = t.Object(
  { password: t.String(), txnId: t.String({ format: 'uuid' }) },
  { title: 'AuthWithPasswordRequest' },
)

export const BenefitDTOSchema = t.Object(
  {
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    description: t.Optional(t.String()),
    linkageDate: t.Optional(t.Date()),
    programName: t.Optional(t.String()),
    validity: t.Optional(t.Date()),
  },
  { title: 'BenefitDTO' },
)

export const FileSchema = t.Recursive((Self) =>
  t.Object(
    {
      absolute: t.Optional(t.Boolean()),
      absoluteFile: t.Optional(Self),
      absolutePath: t.Optional(t.String()),
      canonicalFile: t.Optional(Self),
      canonicalPath: t.Optional(t.String()),
      directory: t.Optional(t.Boolean()),
      file: t.Optional(t.Boolean()),
      freeSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      hidden: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
      parent: t.Optional(t.String()),
      parentFile: t.Optional(Self),
      path: t.Optional(t.String()),
      totalSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      usableSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    },
    { title: 'File' },
  ),
)

export const InputStreamSchema = t.Object({}, { title: 'InputStream' })

export const URISchema = t.Object(
  {
    absolute: t.Optional(t.Boolean()),
    authority: t.Optional(t.String()),
    fragment: t.Optional(t.String()),
    host: t.Optional(t.String()),
    opaque: t.Optional(t.Boolean()),
    path: t.Optional(t.String()),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    query: t.Optional(t.String()),
    rawAuthority: t.Optional(t.String()),
    rawFragment: t.Optional(t.String()),
    rawPath: t.Optional(t.String()),
    rawQuery: t.Optional(t.String()),
    rawSchemeSpecificPart: t.Optional(t.String()),
    rawUserInfo: t.Optional(t.String()),
    scheme: t.Optional(t.String()),
    schemeSpecificPart: t.Optional(t.String()),
    userInfo: t.Optional(t.String()),
  },
  { title: 'URI' },
)

export const URLSchema = t.Object(
  {
    authority: t.Optional(t.String()),
    content: t.Optional(t.Object({})),
    defaultPort: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    file: t.Optional(t.String()),
    host: t.Optional(t.String()),
    path: t.Optional(t.String()),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    protocol: t.Optional(t.String()),
    query: t.Optional(t.String()),
    ref: t.Optional(t.String()),
    userInfo: t.Optional(t.String()),
  },
  { title: 'URL' },
)

export const ByteArrayResourceSchema = t.Object(
  {
    byteArray: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
      }),
    ),
    description: t.Optional(t.String()),
    file: t.Optional(FileSchema),
    filename: t.Optional(t.String()),
    inputStream: t.Optional(InputStreamSchema),
    open: t.Optional(t.Boolean()),
    readable: t.Optional(t.Boolean()),
    uri: t.Optional(URISchema),
    url: t.Optional(URLSchema),
  },
  { title: 'ByteArrayResource' },
)

export const CovinTxnResponseSchema = t.Object(
  { mobileNumber: t.Optional(t.String()), txnId: t.Optional(t.String({ format: 'uuid' })) },
  { title: 'CovinTxnResponse' },
)

export const CreateAccountByVerifiedMobileRequestSchema = t.Object(
  {
    address: t.Optional(t.String()),
    dayOfBirth: t.Optional(t.String({ pattern: '^(0?[1-9]|[12][0-9]|3[01])$' })),
    districtCode: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    gender: t.Optional(t.String({ pattern: '^(M|F|O|U)$' })),
    healthId: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String({ pattern: '^([1-9]|1[012])$' })),
    name: t.Optional(t.String()),
    password: t.Optional(t.String()),
    pincode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    profilePhoto: t.Optional(t.String()),
    restrictions: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    subdistrictCode: t.Optional(t.String()),
    token: t.Optional(t.String()),
    townCode: t.Optional(t.String()),
    txnId: t.String(),
    villageCode: t.Optional(t.String()),
    wardCode: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String({ pattern: '^(\\d{4})$' })),
  },
  { title: 'CreateAccountByVerifiedMobileRequest' },
)

export const CreateAccountJwtResponseSchema = t.Object(
  {
    authMethods: t.Optional(
      t.Array(
        t.UnionEnum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO'], {
          default: undefined,
        }),
      ),
    ),
    dayOfBirth: t.Optional(t.String()),
    districtCode: t.Optional(t.String()),
    districtName: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    gender: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    kycPhoto: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String()),
    name: t.Optional(t.String()),
    new: t.Optional(t.Boolean()),
    stateCode: t.Optional(t.String()),
    stateName: t.Optional(t.String()),
    tags: t.Optional(t.Record(t.String(), t.String())),
    token: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'CreateAccountJwtResponse' },
)

export const CreateAccountWithAadhaarOtpSchema = t.Object(
  {
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    otp: t.Optional(t.String()),
    password: t.Optional(t.String()),
    profilePhoto: t.Optional(t.String()),
    restrictions: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { title: 'CreateAccountWithAadhaarOtp' },
)

export const CreateAccountWithPreVerifiedAadhaarSchema = t.Object(
  {
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    password: t.Optional(t.String()),
    profilePhoto: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
  },
  { title: 'CreateAccountWithPreVerifiedAadhaar' },
)

export const CreateHIdDemoAuthRequestSchema = t.Object(
  {
    aadharNumber: t.Optional(t.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    autoGeneratedBenefitId: t.Optional(t.Boolean()),
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    consentHealthId: t.Optional(t.Boolean()),
    dateOfBirth: t.Optional(t.String()),
    gender: t.Optional(t.String({ pattern: '^(M|F|T)$' })),
    mobileNumber: t.Optional(t.String()),
    name: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'CreateHIdDemoAuthRequest' },
)

export const CreateHealthIdOptRequestSchema = t.Object(
  {
    autoGeneratedBenefitId: t.Optional(t.Boolean()),
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    consentHealthId: t.Optional(t.Boolean()),
    mobileNumber: t.Optional(t.String()),
    otp: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'CreateHealthIdOptRequest' },
)

export const CreateHidBiometricRequestSchema = t.Object(
  {
    aadhaar: t.Optional(t.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    autoGeneratedBenefitId: t.Optional(t.Boolean()),
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    bioType: t.Optional(t.String()),
    consentHealthId: t.Optional(t.Boolean()),
    mobileNumber: t.Optional(t.String()),
    pid: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'CreateHidBiometricRequest' },
)

export const CreateHidMobileRequestSchema = t.Object(
  {
    autoGeneratedBenefitId: t.Optional(t.Boolean()),
    benefitDocType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    consentHealthId: t.Optional(t.Boolean()),
    dateOfBirth: t.Optional(t.String()),
    docNumber: t.Optional(t.String()),
    fileType: t.Optional(t.String()),
    gender: t.Optional(t.String({ pattern: '^(M|F|T)$' })),
    name: t.Optional(t.String()),
    otp: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
    uploadedDoc: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'CreateHidMobileRequest' },
)

export const CreateHidNotifyBenefitRequestSchema = t.Object(
  {
    aadharNumberOrUidToken: t.Optional(t.String()),
    autoGeneratedBenefitId: t.Optional(t.Boolean()),
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    consentHealthId: t.Optional(t.Boolean()),
    dateOfBirth: t.Optional(t.String()),
    gender: t.Optional(t.String({ pattern: '^(M|F|T)$' })),
    mobileNumber: t.Optional(t.String()),
    name: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'CreateHidNotifyBenefitRequest' },
)

export const DistrictDTOSchema = t.Object(
  { code: t.Optional(t.String()), name: t.Optional(t.String()) },
  { title: 'DistrictDTO' },
)

export const GenerateMobileOTPForTxnRequestSchema = t.Object(
  { mobile: t.Optional(t.String()), txnId: t.Optional(t.String()) },
  { title: 'GenerateMobileOTPForTxnRequest' },
)

export const GenerateMobileOTPRequestSchema = t.Object(
  { mobile: t.Optional(t.String()) },
  { title: 'GenerateMobileOTPRequest' },
)

export const HealthFacilityAuthenticationRequestSchema = t.Object(
  { hfrUid: t.Optional(t.String()), password: t.Optional(t.String()) },
  { title: 'HealthFacilityAuthenticationRequest' },
)

export const HealthFacilityAuthenticationResponseSchema = t.Object(
  { changePassword: t.Optional(t.Boolean()), token: t.Optional(t.String()) },
  { title: 'HealthFacilityAuthenticationResponse' },
)

export const HealthFacilityChangedPasswordRequestSchema = t.Object(
  {
    hfrUid: t.Optional(t.String()),
    newPassword: t.Optional(t.String()),
    oldPassword: t.Optional(t.String()),
  },
  { title: 'HealthFacilityChangedPasswordRequest' },
)

export const HealthFacilityPasswordRequestSchema = t.Object(
  { hfrUid: t.Optional(t.String()) },
  { title: 'HealthFacilityPasswordRequest' },
)

export const HealthFacilityPasswordResponseSchema = t.Object(
  { password: t.Optional(t.String()) },
  { title: 'HealthFacilityPasswordResponse' },
)

export const HidBenefitDelinkRequestPayloadSchema = t.Object(
  { benefitName: t.Optional(t.String()), uidToken: t.Optional(t.String()) },
  { title: 'HidBenefitDelinkRequestPayload' },
)

export const HidBenefitLinkedRequestPayloadSchema = t.Object(
  {
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    uidToken: t.Optional(t.String()),
    validity: t.Optional(t.String()),
  },
  { title: 'HidBenefitLinkedRequestPayload' },
)

export const HidBenefitLinkedResponsePayloadSchema = t.Object(
  {
    benefitName: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    status: t.Optional(t.String()),
  },
  { title: 'HidBenefitLinkedResponsePayload' },
)

export const HidBenefitNameSearchRequestSchema = t.Object(
  { benefitId: t.Optional(t.String()), healthId: t.Optional(t.String()) },
  { title: 'HidBenefitNameSearchRequest' },
)

export const HidBenefitRequestPayloadSchema = t.Object(
  {
    address: t.Optional(t.String()),
    authMethods: t.Optional(
      t.Array(
        t.UnionEnum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO'], {
          default: undefined,
        }),
      ),
    ),
    benefitId: t.Optional(t.String()),
    dayOfBirth: t.Optional(t.String()),
    districtCode: t.Optional(t.String()),
    districtName: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    gender: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    kycPhoto: t.Optional(t.String()),
    kycVerified: t.Optional(t.Boolean()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String()),
    name: t.Optional(t.String()),
    new: t.Optional(t.Boolean()),
    pincode: t.Optional(t.String()),
    profilePhoto: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    stateName: t.Optional(t.String()),
    status: t.Optional(t.String()),
    subDistrictCode: t.Optional(t.String()),
    subdistrictName: t.Optional(t.String()),
    tags: t.Optional(t.Record(t.String(), t.String())),
    token: t.Optional(t.String()),
    townCode: t.Optional(t.String()),
    townName: t.Optional(t.String()),
    villageCode: t.Optional(t.String()),
    villageName: t.Optional(t.String()),
    wardCode: t.Optional(t.String()),
    wardName: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'HidBenefitRequestPayload' },
)

export const HidBenefitSearchResponsePayloadSchema = t.Object(
  {
    benefitId: t.Optional(t.String()),
    benefitName: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
  },
  { title: 'HidBenefitSearchResponsePayload' },
)

export const HidChangePasswordRequestPayloadSchema = t.Object(
  { newPassword: t.Optional(t.String()), oldPassword: t.Optional(t.String()) },
  { title: 'HidChangePasswordRequestPayload' },
)

export const HidOtpRequestPaylaodSchema = t.Object(
  {
    newPassword: t.Optional(t.String()),
    otp: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
  },
  { title: 'HidOtpRequestPaylaod' },
)

export const HidStatusRequestPayloadSchema = t.Object(
  { healthIdNumber: t.Optional(t.String()) },
  { title: 'HidStatusRequestPayload' },
)

export const HidUpdateAccountRequestSchema = t.Object(
  {
    address: t.Optional(t.String()),
    dayOfBirth: t.Optional(t.String()),
    districtCode: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String()),
    password: t.Optional(t.String()),
    pincode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    profilePhoto: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    subdistrictCode: t.Optional(t.String()),
    townCode: t.Optional(t.String()),
    villageCode: t.Optional(t.String()),
    wardCode: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'HidUpdateAccountRequest' },
)

export const HidUpdateMobiletRequestSchema = t.Object(
  { healthIdNumber: t.Optional(t.String()), mobile: t.Optional(t.String()) },
  { title: 'HidUpdateMobiletRequest' },
)

export const JwtRequestSchema = t.Object(
  { healthId: t.Optional(t.String()), password: t.Optional(t.String()) },
  { title: 'JwtRequest' },
)

export const JwtResponseSchema = t.Object(
  { token: t.Optional(t.String()) },
  { title: 'JwtResponse' },
)

export const MobileVerificationTokenSchema = t.Object(
  { token: t.Optional(t.String()) },
  { title: 'MobileVerificationToken' },
)

export const ResendOTPRequestSchema = t.Object({ txnId: t.String() }, { title: 'ResendOTPRequest' })

export const ResponseEntitySchema = t.Object(
  {
    body: t.Optional(t.Object({})),
    statusCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    statusCodeValue: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'ResponseEntity' },
)

export const RetrieveHealthIdPayloadResponseSchema = t.Object(
  { healthId: t.Optional(t.String()), healthIdNumber: t.Optional(t.String()) },
  { title: 'RetrieveHealthIdPayloadResponse' },
)

export const RetriveHealthIdMobilePayLoadSchema = t.Object(
  {
    dayOfBirth: t.Optional(t.String({ pattern: '^(0?[1-9]|[12][0-9]|3[01])$' })),
    firstName: t.Optional(t.String()),
    gender: t.Optional(t.String({ pattern: '^(M|F|O|U)$' })),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String({ pattern: '^(0?[1-9]|1[012])$' })),
    name: t.Optional(t.String()),
    otp: t.Optional(t.String()),
    txnId: t.String(),
    yearOfBirth: t.Optional(t.String({ pattern: '^(\\d{4})$' })),
  },
  { title: 'RetriveHealthIdMobilePayLoad' },
)

export const SearchByHealthIdRequestSchema = t.Object(
  { healthId: t.Optional(t.String()) },
  { title: 'SearchByHealthIdRequest' },
)

export const SearchByMobileRequestSchema = t.Object(
  {
    gender: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    name: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'SearchByMobileRequest' },
)

export const SearchResponseSingleSchema = t.Object(
  {
    authMethods: t.Optional(
      t.Array(
        t.UnionEnum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO'], {
          default: undefined,
        }),
      ),
    ),
    healthId: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    name: t.Optional(t.String()),
    tags: t.Optional(t.Record(t.String(), t.String())),
  },
  { title: 'SearchResponseSingle' },
)

export const StatesDTOSchema = t.Object(
  {
    code: t.Optional(t.String()),
    districts: t.Optional(t.Array(DistrictDTOSchema)),
    name: t.Optional(t.String()),
  },
  { title: 'StatesDTO' },
)

export const TagRequestSchema = t.Object(
  { healthId: t.Optional(t.String()), tags: t.Optional(t.Record(t.String(), t.String())) },
  { title: 'TagRequest' },
)

export const TxnResponseSchema = t.Object(
  { txnId: t.Optional(t.String({ format: 'uuid' })) },
  { title: 'TxnResponse' },
)

export const UpdateAccountRequestSchema = t.Object(
  {
    address: t.Optional(t.String()),
    dayOfBirth: t.Optional(t.String()),
    districtCode: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String()),
    password: t.Optional(t.String()),
    pincode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    profilePhoto: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    subdistrictCode: t.Optional(t.String()),
    townCode: t.Optional(t.String()),
    villageCode: t.Optional(t.String()),
    wardCode: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'UpdateAccountRequest' },
)

export const UserDTOSchema = t.Object(
  {
    address: t.Optional(t.String()),
    authMethods: t.Optional(
      t.Array(
        t.UnionEnum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO'], {
          default: undefined,
        }),
      ),
    ),
    dayOfBirth: t.Optional(t.String()),
    districtCode: t.Optional(t.String()),
    districtName: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    gender: t.Optional(t.String()),
    healthId: t.Optional(t.String()),
    healthIdNumber: t.Optional(t.String()),
    kycPhoto: t.Optional(t.String()),
    kycVerified: t.Optional(t.Boolean()),
    lastName: t.Optional(t.String()),
    middleName: t.Optional(t.String()),
    mobile: t.Optional(t.String()),
    monthOfBirth: t.Optional(t.String()),
    name: t.Optional(t.String()),
    new: t.Optional(t.Boolean()),
    pincode: t.Optional(t.String()),
    profilePhoto: t.Optional(t.String()),
    stateCode: t.Optional(t.String()),
    stateName: t.Optional(t.String()),
    subDistrictCode: t.Optional(t.String()),
    subdistrictName: t.Optional(t.String()),
    tags: t.Optional(t.Record(t.String(), t.String())),
    townCode: t.Optional(t.String()),
    townName: t.Optional(t.String()),
    villageCode: t.Optional(t.String()),
    villageName: t.Optional(t.String()),
    wardCode: t.Optional(t.String()),
    wardName: t.Optional(t.String()),
    yearOfBirth: t.Optional(t.String()),
  },
  { title: 'UserDTO' },
)

export const ValidateTokenRequestSchema = t.Object(
  { authToken: t.Optional(t.String()) },
  { title: 'ValidateTokenRequest' },
)

export const VerifyAadhaarOtpSchema = t.Object(
  {
    otp: t.Optional(t.String()),
    restrictions: t.Optional(t.String()),
    txnId: t.Optional(t.String()),
  },
  { title: 'VerifyAadhaarOtp' },
)

export const VerifyAadhaarWithBioSchema = t.Object(
  {
    aadhaar: t.Optional(t.String({ pattern: '^(\\d{12}|\\d{16})*$' })),
    bioType: t.Optional(t.String()),
    pid: t.Optional(t.String()),
    restrictions: t.Optional(t.String()),
  },
  { title: 'VerifyAadhaarWithBio' },
)

export const VerifyMobileRequestSchema = t.Object(
  { otp: t.Optional(t.String()), txnId: t.Optional(t.String()) },
  { title: 'VerifyMobileRequest' },
)
