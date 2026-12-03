import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AadharNumberRequestPayloadSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
})

export type AadharNumberRequestPayload = z.infer<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
})

export type AadharOtpGenerateRequestPayLoad = z.infer<typeof AadharOtpGenerateRequestPayLoadSchema>

export const AuthAccountAadhaarBioRequestSchema = z.object({
  authType: z.enum(['FINGERSCAN', 'IRIS', 'OTP']).exactOptional(),
  bioType: z.string().exactOptional(),
  pid: z.string().exactOptional(),
  txnId: z.uuid().exactOptional(),
})

export type AuthAccountAadhaarBioRequest = z.infer<typeof AuthAccountAadhaarBioRequestSchema>

export const AuthAccountAadhaarOTPRequestSchema = z.object({
  otp: z.string().regex(/^([1-9][0-9]*)$/),
  txnId: z.uuid(),
})

export type AuthAccountAadhaarOTPRequest = z.infer<typeof AuthAccountAadhaarOTPRequestSchema>

export const AuthAccountMobileOTPRequestSchema = z.object({
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type AuthAccountMobileOTPRequest = z.infer<typeof AuthAccountMobileOTPRequestSchema>

export const AuthAccountWithDemographicsRequestSchema = z.object({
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

export type AuthAccountWithDemographicsRequest = z.infer<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = z.object({
  authMethod: z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
  healthid: z.string().exactOptional(),
})

export type AuthInitRequest = z.infer<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = z.object({ healthid: z.string().exactOptional() })

export type AuthMobileOTPRequest = z.infer<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = z.object({
  gender: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  txnId: z.string(),
  yearOfBirth: z.string().exactOptional(),
})

export type AuthWithMobileTxnAndUserData = z.infer<typeof AuthWithMobileTxnAndUserDataSchema>

export const AuthWithPasswordRequestSchema = z.object({ password: z.string(), txnId: z.uuid() })

export type AuthWithPasswordRequest = z.infer<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  linkageDate: z.iso.datetime({ offset: true }).exactOptional(),
  programName: z.string().exactOptional(),
  validity: z.iso.date().exactOptional(),
})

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

export const FileSchema: z.ZodType<FileType> = z.object({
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

export type File = z.infer<typeof FileSchema>

export const InputStreamSchema = z.object({})

export type InputStream = z.infer<typeof InputStreamSchema>

export const URISchema = z.object({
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

export type URI = z.infer<typeof URISchema>

export const URLSchema = z.object({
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

export type URL = z.infer<typeof URLSchema>

export const ByteArrayResourceSchema = z.object({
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

export type ByteArrayResource = z.infer<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = z.object({
  mobileNumber: z.string().exactOptional(),
  txnId: z.uuid().exactOptional(),
})

export type CovinTxnResponse = z.infer<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = z.object({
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

export type CreateAccountByVerifiedMobileRequest = z.infer<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = z.object({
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

export type CreateAccountJwtResponse = z.infer<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = z.object({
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

export type CreateAccountWithAadhaarOtp = z.infer<typeof CreateAccountWithAadhaarOtpSchema>

export const CreateAccountWithPreVerifiedAadhaarSchema = z.object({
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  password: z.string().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type CreateAccountWithPreVerifiedAadhaar = z.infer<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = z.object({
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

export type CreateHIdDemoAuthRequest = z.infer<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = z.object({
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  mobileNumber: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHealthIdOptRequest = z.infer<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = z.object({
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

export type CreateHidBiometricRequest = z.infer<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = z.object({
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

export type CreateHidMobileRequest = z.infer<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = z.object({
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

export type CreateHidNotifyBenefitRequest = z.infer<typeof CreateHidNotifyBenefitRequestSchema>

export const DistrictDTOSchema = z.object({
  code: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type DistrictDTO = z.infer<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = z.object({
  mobile: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type GenerateMobileOTPForTxnRequest = z.infer<typeof GenerateMobileOTPForTxnRequestSchema>

export const GenerateMobileOTPRequestSchema = z.object({ mobile: z.string().exactOptional() })

export type GenerateMobileOTPRequest = z.infer<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = z.object({
  hfrUid: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type HealthFacilityAuthenticationRequest = z.infer<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = z.object({
  changePassword: z.boolean().exactOptional(),
  token: z.string().exactOptional(),
})

export type HealthFacilityAuthenticationResponse = z.infer<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = z.object({
  hfrUid: z.string().exactOptional(),
  newPassword: z.string().exactOptional(),
  oldPassword: z.string().exactOptional(),
})

export type HealthFacilityChangedPasswordRequest = z.infer<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = z.object({ hfrUid: z.string().exactOptional() })

export type HealthFacilityPasswordRequest = z.infer<typeof HealthFacilityPasswordRequestSchema>

export const HealthFacilityPasswordResponseSchema = z.object({
  password: z.string().exactOptional(),
})

export type HealthFacilityPasswordResponse = z.infer<typeof HealthFacilityPasswordResponseSchema>

export const HidBenefitDelinkRequestPayloadSchema = z.object({
  benefitName: z.string().exactOptional(),
  uidToken: z.string().exactOptional(),
})

export type HidBenefitDelinkRequestPayload = z.infer<typeof HidBenefitDelinkRequestPayloadSchema>

export const HidBenefitLinkedRequestPayloadSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  uidToken: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type HidBenefitLinkedRequestPayload = z.infer<typeof HidBenefitLinkedRequestPayloadSchema>

export const HidBenefitLinkedResponsePayloadSchema = z.object({
  benefitName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type HidBenefitLinkedResponsePayload = z.infer<typeof HidBenefitLinkedResponsePayloadSchema>

export const HidBenefitNameSearchRequestSchema = z.object({
  benefitId: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
})

export type HidBenefitNameSearchRequest = z.infer<typeof HidBenefitNameSearchRequestSchema>

export const HidBenefitRequestPayloadSchema = z.object({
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

export type HidBenefitRequestPayload = z.infer<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
})

export type HidBenefitSearchResponsePayload = z.infer<typeof HidBenefitSearchResponsePayloadSchema>

export const HidChangePasswordRequestPayloadSchema = z.object({
  newPassword: z.string().exactOptional(),
  oldPassword: z.string().exactOptional(),
})

export type HidChangePasswordRequestPayload = z.infer<typeof HidChangePasswordRequestPayloadSchema>

export const HidOtpRequestPaylaodSchema = z.object({
  newPassword: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type HidOtpRequestPaylaod = z.infer<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = z.object({
  healthIdNumber: z.string().exactOptional(),
})

export type HidStatusRequestPayload = z.infer<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = z.object({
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

export type HidUpdateAccountRequest = z.infer<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = z.object({
  healthIdNumber: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
})

export type HidUpdateMobiletRequest = z.infer<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = z.object({
  healthId: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type JwtRequest = z.infer<typeof JwtRequestSchema>

export const JwtResponseSchema = z.object({ token: z.string().exactOptional() })

export type JwtResponse = z.infer<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = z.object({ token: z.string().exactOptional() })

export type MobileVerificationToken = z.infer<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = z.object({ txnId: z.string() })

export type ResendOTPRequest = z.infer<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = z.object({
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

export type ResponseEntity = z.infer<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = z.object({
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
})

export type RetrieveHealthIdPayloadResponse = z.infer<typeof RetrieveHealthIdPayloadResponseSchema>

export const RetriveHealthIdMobilePayLoadSchema = z.object({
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

export type RetriveHealthIdMobilePayLoad = z.infer<typeof RetriveHealthIdMobilePayLoadSchema>

export const SearchByHealthIdRequestSchema = z.object({ healthId: z.string().exactOptional() })

export type SearchByHealthIdRequest = z.infer<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = z.object({
  gender: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  name: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type SearchByMobileRequest = z.infer<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = z.object({
  authMethods: z
    .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
    .exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
})

export type SearchResponseSingle = z.infer<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = z.object({
  code: z.string().exactOptional(),
  districts: z.array(DistrictDTOSchema).exactOptional(),
  name: z.string().exactOptional(),
})

export type StatesDTO = z.infer<typeof StatesDTOSchema>

export const TagRequestSchema = z.object({
  healthId: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
})

export type TagRequest = z.infer<typeof TagRequestSchema>

export const TxnResponseSchema = z.object({ txnId: z.uuid().exactOptional() })

export type TxnResponse = z.infer<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = z.object({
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

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = z.object({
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

export type UserDTO = z.infer<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = z.object({ authToken: z.string().exactOptional() })

export type ValidateTokenRequest = z.infer<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = z.object({
  otp: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type VerifyAadhaarOtp = z.infer<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
  bioType: z.string().exactOptional(),
  pid: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
})

export type VerifyAadhaarWithBio = z.infer<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = z.object({
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type VerifyMobileRequest = z.infer<typeof VerifyMobileRequestSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' }

export const postV1AccountAadhaarGenerateOTPHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1AccountAadhaarVerifyOTPHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: VerifyAadhaarOtpSchema,
})

export const getV1AccountBenefitsHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1AccountChangePasswdByAadhaarHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: HidOtpRequestPaylaodSchema,
})

export const postV1AccountChangePasswdByMobileHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: HidOtpRequestPaylaodSchema,
})

export const getV1AccountChangePasswdGenerateAadhaarOTPHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const getV1AccountChangePasswdGenerateMobileOTPHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1AccountChangePasswordHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: HidChangePasswordRequestPayloadSchema,
})

export const getV1AccountGetCardHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const getV1AccountGetPngCardHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const getV1AccountGetSvgCardHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const getV1AccountProfileHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1AccountProfileHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: UpdateAccountRequestSchema,
})

export const deleteV1AccountProfileHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const getV1AccountQrCodeHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1AccountTokenHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: ValidateTokenRequestSchema,
})

export const postV1AuthAuthPasswordHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: JwtRequestSchema,
})

export const postV1AuthAuthWithMobileHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthMobileOTPRequestSchema,
})

export const postV1AuthAuthWithMobileTokenHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthWithMobileTxnAndUserDataSchema,
})

export const getV1AuthCertHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
})

export const postV1AuthConfirmWithAadhaarBioHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthAccountAadhaarBioRequestSchema,
})

export const postV1AuthConfirmWithAadhaarOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthAccountAadhaarOTPRequestSchema,
})

export const postV1AuthConfirmWithDemographicsHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthAccountWithDemographicsRequestSchema,
})

export const postV1AuthConfirmWithMobileOTPHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthAccountMobileOTPRequestSchema,
})

export const postV1AuthConfirmWithPasswordHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthWithPasswordRequestSchema,
})

export const postV1AuthInitHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthInitRequestSchema,
})

export const postV1AuthResendAuthOTPHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: ResendOTPRequestSchema,
})

export const postV1ForgotHealthIdAadhaarHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AuthAccountAadhaarOTPRequestSchema,
})

export const postV1ForgotHealthIdAadhaarGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AadharOtpGenerateRequestPayLoadSchema,
})

export const postV1ForgotHealthIdMobileHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: RetriveHealthIdMobilePayLoadSchema,
})

export const postV1ForgotHealthIdMobileGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: GenerateMobileOTPRequestSchema,
})

export const getV1HaLgdDistrictsHandler = defineHandler({
  query: z.object({ stateCode: z.string() }),
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
})

export const getV1HaLgdStatesHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
})

export const getV1HaTagsHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
})

export const postV1HaTagsHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: TagRequestSchema,
})

export const deleteV1HaTagsHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
})

export const postV1HealthFacilityAuthenticateHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HealthFacilityAuthenticationRequestSchema,
})

export const postV1HealthFacilityChangePasswordHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HealthFacilityChangedPasswordRequestSchema,
})

export const postV1HealthFacilityCreateHealthIdWithPreVerifiedHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateAccountWithPreVerifiedAadhaarSchema,
})

export const postV1HealthFacilityGeneratePasswordHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HealthFacilityPasswordRequestSchema,
})

export const postV1HealthFacilityGenerateOtpHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'x-token': z.string(),
  }),
  json: AadharOtpGenerateRequestPayLoadSchema,
})

export const getV1HealthFacilityGetSvgCardHandler = defineHandler({
  header: z.object({
    'accept-language': z.string().default('en-US').exactOptional(),
    'health-id': z.string(),
    'x-token': z.string(),
  }),
})

export const postV1HealthFacilityResetPasswordHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HealthFacilityPasswordRequestSchema,
})

export const postV1HidBenefitAadhaarGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AadharOtpGenerateRequestPayLoadSchema,
})

export const postV1HidBenefitAadhaarVerifyAadharOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateHealthIdOptRequestSchema,
})

export const postV1HidBenefitAadhaarVerifyBioHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateHidBiometricRequestSchema,
})

export const postV1HidBenefitCreateHealthIdDemoAuthHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateHIdDemoAuthRequestSchema,
})

export const postV1HidBenefitDelinkHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidBenefitDelinkRequestPayloadSchema,
})

export const postV1HidBenefitLinkHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidBenefitLinkedRequestPayloadSchema,
})

export const postV1HidBenefitMobileCreateHealthIdHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateHidMobileRequestSchema,
})

export const postV1HidBenefitMobileGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: GenerateMobileOTPRequestSchema,
})

export const postV1HidBenefitNotifyBenefitHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateHidNotifyBenefitRequestSchema,
})

export const postV1HidBenefitSearchAadhaarHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AadharNumberRequestPayloadSchema,
})

export const postV1HidBenefitSearchHealthIdNumberHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidBenefitNameSearchRequestSchema,
})

export const postV1HidBenefitUpdateMobileHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidUpdateMobiletRequestSchema,
})

export const postV1HidBenefitUpdateProfileHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidUpdateAccountRequestSchema,
})

export const postV1HidBenefitUpdateStatusHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: HidStatusRequestPayloadSchema,
})

export const postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateAccountWithAadhaarOtpSchema,
})

export const postV1RegistrationAadhaarCreateHealthIdWithPreVerifiedHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateAccountWithPreVerifiedAadhaarSchema,
})

export const postV1RegistrationAadhaarGenerateMobileOTPHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: GenerateMobileOTPForTxnRequestSchema,
})

export const postV1RegistrationAadhaarGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AadharOtpGenerateRequestPayLoadSchema,
})

export const postV1RegistrationAadhaarResendAadhaarOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: ResendOTPRequestSchema,
})

export const postV1RegistrationAadhaarSearchAadharHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: AadharNumberRequestPayloadSchema,
})

export const postV1RegistrationAadhaarVerifyBioHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: VerifyAadhaarWithBioSchema,
})

export const postV1RegistrationAadhaarVerifyMobileOTPHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: VerifyMobileRequestSchema,
})

export const postV1RegistrationAadhaarVerifyOTPHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: VerifyAadhaarOtpSchema,
})

export const postV1RegistrationMobileCreateHealthIdHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: CreateAccountByVerifiedMobileRequestSchema,
})

export const postV1RegistrationMobileGenerateOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: GenerateMobileOTPRequestSchema,
})

export const postV1RegistrationMobileResendOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: ResendOTPRequestSchema,
})

export const postV1RegistrationMobileVerifyOtpHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: VerifyMobileRequestSchema,
})

export const postV1SearchExistsByHealthIdHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: SearchByHealthIdRequestSchema,
})

export const postV1SearchSearchByHealthIdHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: SearchByHealthIdRequestSchema,
})

export const postV1SearchSearchByMobileHandler = defineHandler({
  header: z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
  json: SearchByMobileRequestSchema,
})
