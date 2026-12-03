import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessResponseSchema = type({
  access_token: type('string').describe(
    'The access token that can be used to call the DigiLocker APIs.',
  ),
  digilocker_id: type('string').describe(
    'A unique 36 character DigiLocker Id of the user account.',
  ),
  dob: type('number.integer').describe(
    'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
  ),
  eaadhar: type("'Y' | 'N'").describe(
    'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
  ),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The duration in seconds for which the access token is valid'),
  gender: type("'M' | 'F' | 'T'").describe(
    'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
  ),
  name: type('string').describe('The name of the user as registered with DigiLocker.'),
  reference_key: type('string').describe('A unique reference of the user account.'),
  refresh_token: type('string').describe(
    'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
  ),
  scope: type('string').describe('Scope of the token.'),
  token_type: type('string').describe('The type of token which will always be Bearer.'),
})

export type AccessResponse = typeof AccessResponseSchema.infer

export const AccessTokenSchema = type({
  client_id: 'string',
  client_secret: 'string',
  'code?': 'string',
  'code_verifier?': 'string',
  grant_type: "'authorization_code'",
  'redirect_uri?': 'string',
})

export type AccessToken = typeof AccessTokenSchema.infer

export const AuthTokenResponseSchema = type({
  access_token: type('string').describe(
    'The access token that can be used to call the\n    DigiLocker APIs.',
  ),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The duration in seconds for which the access token is\n            valid.'),
  refresh_token: type('string').describe(
    'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
  ),
  scope: type('string').describe('Scope of the token.'),
  token_type: type('string').describe('The type of token which will always be Bearer.'),
})

export type AuthTokenResponse = typeof AuthTokenResponseSchema.infer

export const DemoAuthSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'consent?': type('string').describe(
    'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
  ),
  'demoauth?': type('string').describe(
    'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
  ),
  'dob?': type('number.integer').describe(
    'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
  ),
  'gender?': type("'M' | 'F' | 'T'").describe(
    'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'mobile?': type('number.integer').describe(
    'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
  ),
  'name?': type('string').describe('This is name of the user as mentioned in Aadhaar.'),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
  'uid?': type('number.integer').describe(
    'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
  ),
  'verification?': type('string').describe(
    'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
  ),
})

export type DemoAuth = typeof DemoAuthSchema.infer

export const DemoAuthResponseSchema = type({
  'details?': type({
    access_token: type('string').describe(
      'The access token that can be used to call the DigiLocker APIs.',
    ),
    expires_in: type('string').describe(
      'The duration in seconds for which the access token is valid.',
    ),
    mobile: type('number.integer').describe(
      'The masked mobile number of the user on which the OTP has been sent.           ',
    ),
    refresh_token: type('string').describe(
      'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
    ),
    scope: type('string').describe('Scope of the token'),
    token_type: type('string').describe('The type of token which will always be Bearer.'),
  }),
})

export type DemoAuthResponse = typeof DemoAuthResponseSchema.infer

export const DemoAuthVerifySchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'mobile?': type('number.integer').describe(
    'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
  ),
  'otp?': type('number.integer').describe('The OTP provided by the user.'),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
})

export type DemoAuthVerify = typeof DemoAuthVerifySchema.infer

export const DemoAuthVerifyResponseSchema = type({
  'details?': type({
    access_token: type('string').describe(
      'The access token that can be used to call the DigiLocker APIs.',
    ),
    expires_in: type('string').describe(
      'The duration in seconds for which the access token is valid.',
    ),
    refresh_token: type('string').describe(
      'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
    ),
    scope: type('string').describe('Scope of the token'),
    token_type: type('string').describe('The type of token which will always be Bearer.'),
  }),
})

export type DemoAuthVerifyResponse = typeof DemoAuthVerifyResponseSchema.infer

export const DeviceAccessTokenSchema = type({
  'client_id?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'device_code?': type('string').describe(
    'The device verification code. The device_code field from Get Device Code Response.',
  ),
  'dl_otp?': type('string').describe('The OTP collected from the user'),
  'grant_type?': type('string').describe(
    'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
  ),
})

export type DeviceAccessToken = typeof DeviceAccessTokenSchema.infer

export const DeviceAuthorizationCodeSchema = type({
  'client_id?': 'string',
  'dl_mobile?': type('number.integer').describe(
    'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
  ),
  'dl_username?': type('string').describe(
    'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
  ),
  'response_type?': type('string').describe('The parameter must be set to device_code.'),
})

export type DeviceAuthorizationCode = typeof DeviceAuthorizationCodeSchema.infer

export const DeviceAuthorizationCodeResponseSchema = type({
  device_code: type('string').describe('The device verification code.'),
  dl_masked_email: type('string').describe('The masked email on which the OTP is sent.'),
  dl_masked_mobile: type('number.integer').describe(
    'The masked mobile number on which the OTP is sent.',
  ),
  expires_in: type('number.integer').describe(
    'The duration in seconds for which the code is valid.',
  ),
})

export type DeviceAuthorizationCodeResponse = typeof DeviceAuthorizationCodeResponseSchema.infer

export const DocTypeSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'orgid?': type('string').describe(
    'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
  ),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
})

export type DocType = typeof DocTypeSchema.infer

export const DocTypeResponseSchema = type({
  documents: type(
    type(
      type({
        description: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        doctype: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type DocTypeResponse = typeof DocTypeResponseSchema.infer

export const EaadharXamlSchemaSchema = type({
  KycRes: type({
    Rar: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    Signature: type({
      KeyInfo: type({
        X509Data: type({
          X509Certificate: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          X509SubjectName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
      SignatureValue: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      SignedInfo: type({
        CanonicalizationMethod: type({
          Algorithm: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        Reference: type({
          DigestMethod: type({
            Algorithm: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
          DigestValue: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          Transforms: type({
            Transform: type({
              Algorithm: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          }),
          URI: 'string',
        }),
        SignatureMethod: type({
          Algorithm: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
      xmlns: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    UidData: type({
      LData: type({
        co: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        country: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        dist: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lang: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lm: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        loc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        state: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vtc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      Pht: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      Poa: type({
        co: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        country: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        dist: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lm: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        loc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        state: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vtc: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      Poi: type({
        dob: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        gender: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      Prn: type({
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      tkn: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      uid: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    code: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    ret: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    ts: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    ttl: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    txn: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
})

export type EaadharXamlSchema = typeof EaadharXamlSchemaSchema.infer

export const FileUploadSchema = type({
  'Content-Type?': type('string').describe(
    'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
  ),
})

export type FileUpload = typeof FileUploadSchema.infer

export const FileUploadResponseSchema = type({
  'details?': type({
    Path: type('string').describe(
      'The destination path of the file in DigiLocker including filename.',
    ),
    size: type('string').describe('Size of file.'),
  }),
})

export type FileUploadResponse = typeof FileUploadResponseSchema.infer

export const GetStatisticsSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
})

export type GetStatistics = typeof GetStatisticsSchema.infer

export const GetStatisticsResponseSchema = type({
  authentic_documents: type('string').describe(
    'Count of authentic documents available through DigiLocker.',
  ),
  count_as_on: type('string').describe('The date on which this statistics is generated.'),
  issuers: type('string').describe('Count of issuer organizations registered on DigiLocker.'),
  monthwise_registations: type({
    'count?': type('number.integer').describe(
      'Count of cumulative user registrations in the given month.',
    ),
    'details2?': type({
      'count?': type('number.integer').describe(
        'Count of cumulative user registrations in the given month.',
      ),
      'id?': type('number.integer').describe('Unique id of the list item.'),
      'month?': type('number.integer').describe(
        'Month of the year in numeric format with January as 1',
      ),
      'year?': type('number.integer').describe('Year in YYYY format'),
    }),
    'id?': type('number.integer').describe('Unique id of the list item.'),
    'month?': type('number.integer').describe(
      'Month of the year in numeric format with January as 1',
    ),
    'year?': type('number.integer').describe('Year in YYYY format'),
  }).describe('List of last 12 months cumulative user registrations'),
  requestors: type('string').describe('Count of requester organizations registered on DigiLocker.'),
  users: type('string').describe('Count of registered users on DigiLocker.'),
  yearwise_authentic_documents: type({
    'count?': type('number.integer').describe(
      'Count of cumulative user authentic documents in\n  the given year.',
    ),
    'details?': type({
      'count?': type('number.integer').describe(
        'Count of cumulative user authentic documents in the given year.',
      ),
      'id?': type('number.integer').describe('Unique id of the list item.'),
      'year?': type('number.integer').describe('Year in YYYY format.'),
    }),
    'details1?': type({
      'count?': type('number.integer').describe(
        'Count of cumulative user authentic documents in the given year.',
      ),
      'id?': type('number.integer').describe('Unique id of the list item.'),
      'year?': type('number.integer').describe('Year in YYYY format.'),
    }),
    'details2?': type({
      'count?': type('number.integer').describe(
        'Count of cumulative user authentic documents in the given year.  ',
      ),
      'id?': type('number.integer').describe('Unique id of the list item.'),
      'year?': type('number.integer').describe('Year in YYYY format.'),
    }),
    'id?': type('number.integer').describe('Unique id of the list item.'),
    'year?': type('number.integer').describe('Year in YYYY format.'),
  }).describe('List of cumulative year-wise counts of authentic documents in DigiLocker.'),
  id: 'unknown',
  month: 'unknown',
  year: 'unknown',
  count: 'unknown',
})

export type GetStatisticsResponse = typeof GetStatisticsResponseSchema.infer

export const IssuerSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
})

export type Issuer = typeof IssuerSchema.infer

export const IssuerResponseSchema = type({
  issuers: type(
    type(
      type({
        categories: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        description: 'string',
        issuerid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        orgid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type IssuerResponse = typeof IssuerResponseSchema.infer

export const PullDocumentSchemaSchema = type({
  'chasis_no?': type('string').describe(
    'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
  ),
  'consent?': type('string').describe(
    'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
  ),
  'doctype?': type('string').describe('A 5 character unique document type provided by DigiLocker.'),
  'orgid?': type('string').describe(
    'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
  ),
  'reg_no?': type('string').describe(
    'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
  ),
})

export type PullDocumentSchema = typeof PullDocumentSchemaSchema.infer

export const PushUriSchema = type({
  'action?': type('string').describe(
    'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
  ),
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'digilockerid?': type('number.integer').describe(
    'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
  ),
  'docid?': type('string').describe(
    'A unique number of the document. This id will be unique within the document type issued by the issuer.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'issuedate?': type('string').describe('The issue date of the document in DDMMYYYY format.'),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
  'uri?': type('string').describe('This is the unique identifier of the document.'),
  'validfrom?': type('number.integer').describe(
    'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
  ),
  'validto?': type('string').describe('The expiry date of the document in DDMMYYYY format.'),
})

export type PushUri = typeof PushUriSchema.infer

export const RefreshAccessTokenSchema = type({ grant_type: 'string', refresh_Token: 'string' })

export type RefreshAccessToken = typeof RefreshAccessTokenSchema.infer

export const RefreshTokenSchema = type({
  client_id: 'string',
  client_secret: 'string',
  grant_type: "'refresh_token'",
  refresh_token: 'string',
})

export type RefreshToken = typeof RefreshTokenSchema.infer

export const Response1Schema = type({
  'error?': type('string').describe('repository_service_inactive'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response1 = typeof Response1Schema.infer

export const Response10Schema = type({
  'error?': type('string').describe('mobile_exists'),
  'error_description?': type('string').describe(
    'A DigiLocker account already exists with this mobile number.',
  ),
})

export type Response10 = typeof Response10Schema.infer

export const Response11Schema = type({
  'error?': type('string').describe('auth_failure'),
  'error_description?': type('string').describe(
    'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
  ),
})

export type Response11 = typeof Response11Schema.infer

export const Response12Schema = type({
  'error?': type('string').describe('invalid_parameter'),
  'error_description?': type('string').describe(
    'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
  ),
})

export type Response12 = typeof Response12Schema.infer

export const Response13Schema = type({
  'error?': type('string').describe('repository_service_configerror'),
  'error_description?': type('string').describe(
    'The issuer service is not available. Please contact DigiLocker support.',
  ),
})

export type Response13 = typeof Response13Schema.infer

export const Response14Schema = type({
  'error?': type('string').describe('invalid_orgid'),
  'error_description?': type('string').describe('The orgid parameter is missing or invalid.'),
})

export type Response14 = typeof Response14Schema.infer

export const Response15Schema = type({
  'error?': type('string').describe('invalid_doctype'),
  'error_description?': type('string').describe('The doctype parameter is missing or invalid.'),
})

export type Response15 = typeof Response15Schema.infer

export const Response16Schema = type({
  'error?': type('string').describe('pull_response_pending'),
  'error_description?': type('string').describe(
    'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
  ),
})

export type Response16 = typeof Response16Schema.infer

export const Response17Schema = type({
  'error?': type('string').describe('uri_exists'),
  'error_description?': type('string').describe(
    'This document already exists in your Issued Documents.',
  ),
})

export type Response17 = typeof Response17Schema.infer

export const Response18Schema = type({
  'error?': type('string').describe('aadhaar_not_linked'),
  'error_description?': type('string').describe(
    'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
  ),
})

export type Response18 = typeof Response18Schema.infer

export const Response2Schema = type({
  'error?': type('string').describe('repository_service_unpublished'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response2 = typeof Response2Schema.infer

export const Response3Schema = type({
  'error?': type('string').describe('repository_service_unresponsive'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response3 = typeof Response3Schema.infer

export const Response4Schema = type({
  'error?': type('string').describe('repository_service_configerror'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response4 = typeof Response4Schema.infer

export const Response5Schema = type({
  'error?': type('string').describe('repository_service_resperror'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response5 = typeof Response5Schema.infer

export const Response6Schema = type({
  'error?': type('string').describe('repository_service_exception'),
  'error_description?': type('string').describe('Internal server error'),
})

export type Response6 = typeof Response6Schema.infer

export const Response7Schema = type({
  'error?': type('string').describe('parameter_missing'),
  'error_description?': type('string').describe(
    'One or more of the mandatory parameters is missing',
  ),
})

export type Response7 = typeof Response7Schema.infer

export const Response8Schema = type({
  'error?': type('string').describe('invalid_ts'),
  'error_description?': type('string').describe('Timestamp parameter is invalid'),
})

export type Response8 = typeof Response8Schema.infer

export const Response9Schema = type({
  'error?': type('string').describe('hmac_mismatch'),
  'error_description?': type('string').describe('HMAC does not match'),
})

export type Response9 = typeof Response9Schema.infer

export const ResponseFiveSchema = type({
  'error?': type('string').describe('otp_error'),
  'error_description?': type('string').describe(
    'OTP could not be sent as the account may not have a valid mobile or a valid email.',
  ),
})

export type ResponseFive = typeof ResponseFiveSchema.infer

export const ResponseFourSchema = type({
  'error?': type('string').describe('multiple_mobile_accounts'),
  'error_description?': type('string').describe(
    'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
  ),
})

export type ResponseFour = typeof ResponseFourSchema.infer

export const ResponseOneSchema = type({
  'error?': type('string').describe('invalid_response_type'),
  'error_description?': type('string').describe('The response_type parameter is invalid'),
})

export type ResponseOne = typeof ResponseOneSchema.infer

export const ResponseSevenSchema = type({
  'error?': type('string').describe('partner_service_unresponsive'),
  'error_description?': type('string').describe('Internal server error'),
})

export type ResponseSeven = typeof ResponseSevenSchema.infer

export const ResponseSixSchema = type({
  'error?': type('string').describe('unexpected_error'),
  'error_description?': type('string').describe('Internal server error'),
})

export type ResponseSix = typeof ResponseSixSchema.infer

export const ResponseThreeSchema = type({
  'error?': type('string').describe('invalid_mobile'),
  'error_description?': type('string').describe('The dl_mobile parameter is invalid'),
})

export type ResponseThree = typeof ResponseThreeSchema.infer

export const ResponseTwoSchema = type({
  'error?': type('string').describe('invalid_username'),
  'error_description?': type('string').describe('The dl_username parameter is invalid'),
})

export type ResponseTwo = typeof ResponseTwoSchema.infer

export const SearchParametersSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'doctype?': type('string').describe('A 5 character unique document type provided by DigiLocker.'),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'orgid?': type('string').describe(
    'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
  ),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
})

export type SearchParameters = typeof SearchParametersSchema.infer

export const SearchParametersResponseSchema = type(
  type(
    type({
      example: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      label: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      paramname: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'valuelist?': 'unknown',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)

export type SearchParametersResponse = typeof SearchParametersResponseSchema.infer

export const VerifyAccountSchema = type({
  'clientid?': type('string').describe(
    'Provide the client id that was created during the application registration process on Partners Portal.',
  ),
  'hmac?': type('File').describe(
    'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
  ),
  'mobile?': type('number.integer').describe(
    'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
  ),
  'ts?': type('string').describe(
    'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
  ),
  'uid?': type('number.integer').describe(
    'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
  ),
})

export type VerifyAccount = typeof VerifyAccountSchema.infer

export const VerifyAccountResponseSchema = type({
  digilockerid: type('string').describe('A unique 36 character DigiLocker Id of the user account.'),
  registered: type('string').describe(
    'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
  ),
})

export type VerifyAccountResponse = typeof VerifyAccountResponseSchema.infer

export const XMLFormatSchemaSchema = type({
  CertificateData: type(type({})).array(),
  Signature: type({
    KeyInfo: type({ 'X509Data?': 'unknown' }),
    'SignatureValue?': 'unknown',
    'SignedInfo?': 'unknown',
  }),
})

export type XMLFormatSchema = typeof XMLFormatSchemaSchema.infer

export const Customkey2SecurityScheme = { in: 'header', name: 'X-2', type: 'apiKey' }
export const Customkeys1SecurityScheme = { in: 'header', name: 'X1123', type: 'apiKey' }
export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const OauthAuthorizeCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/authorize',
      scopes: {},
      tokenUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/token',
    },
  },
  type: 'oauth2',
}
export const OauthsecuritySecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { default: 'default scope' },
      tokenUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/token',
    },
  },
  type: 'oauth2',
}

export const postAccount1PushuriHandler = defineHandler({
  form: {
    '~standard': type({
      'action?': type('string').describe(
        'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
      ),
      'clientid?': type('string').describe(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
      'digilockerid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
        ),
      'docid?': type('string').describe(
        'A unique number of the document. This id will be unique within the document type issued by the issuer.',
      ),
      'hmac?': type('File').describe(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
      'issuedate?': type('string').describe('The issue date of the document in DDMMYYYY format.'),
      'ts?': type('string').describe(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
      'uri?': type('string').describe('This is the unique identifier of the document.'),
      'validfrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
        ),
      'validto?': type('string').describe('The expiry date of the document in DDMMYYYY format.'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAccount2VerifyHandler = defineHandler({
  form: {
    '~standard': type({
      'clientid?': type('string').describe(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
      'hmac?': type('File').describe(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
      'mobile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      'ts?': type('string').describe(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
      'uid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
        ),
    })['~standard'],
  },
  response: { '~standard': VerifyAccountResponseSchema['~standard'] },
})

export const getOauth21AuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      'client_id?': 'string',
      response_type: 'string',
      redirect_uri: 'string',
      state: 'string',
      'Code_challenge?': type({ 'parameter?': "'Base64URL' | 'SHA256'" }),
      'Code_challenge_method?': type({ 'parameter?': "'S256'" }),
      'dl_flow?': 'string',
      'Verified_mobile?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'details?': type({
        access_token: 'string',
        expires_in: 'number.integer',
        scope: 'string',
        token_type: 'string',
      }),
    })['~standard'],
  },
})

export const postOauth21CodeHandler = defineHandler({
  json: { '~standard': DeviceAuthorizationCodeSchema['~standard'] },
  response: { '~standard': DeviceAuthorizationCodeResponseSchema['~standard'] },
})

export const postOauth21FileUploadHandler = defineHandler({
  header: { '~standard': type({ 'path?': 'string', 'hmac?': 'string' })['~standard'] },
  response: { '~standard': FileUploadResponseSchema['~standard'] },
})

export const getOauth21FileUriHandler = defineHandler({
  param: { '~standard': type({ uri: 'string' })['~standard'] },
})

export const getOauth21FilesIndexHandler = defineHandler({
  response: {
    '~standard': type({
      directory: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      items: type(
        type(
          type({
            date: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            description: 'string',
            id: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuer: 'string',
            mime: 'string',
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            parent: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            size: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            uri: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    })['~standard'],
  },
})

export const getOauth21FilesIssuedHandler = defineHandler({
  response: {
    '~standard': type({
      'details?': type({
        date: type('string').describe(
          'This contains the date on which the certificate was last modified in DigiLocker.',
        ),
        description: type('string').describe(
          'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
        ),
        doctype: type('string').describe(
          'A 5 character unique document type provided by DigiLocker.',
        ),
        issuer: type('string').describe('The name of the issuer.'),
        issuerid: type('string').describe('Unique DigiLocker issuer id as mentioned in the URI.'),
        mime: type('string').describe(
          'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
        ),
        name: type('string').describe('The name of the certificate.'),
        parent: type('string').describe('This will be blank.'),
        size: type('string').describe('This will be blank.'),
        type: type('string').describe('String file.'),
        uri: type('string').describe(
          'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
        ),
      }),
    })['~standard'],
  },
})

export const getOauth21FilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'details?': type({
        date: type('string').describe(
          'This contains the date of file upload in case of self uploaded documents',
        ),
        description: type('string').describe(
          'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
        ),
        id: type('number.integer').describe('The id if this item is a folder.'),
        issuer: type('string').describe(
          'The name of the issuer. This is blank in case of uploaded documents and folders.',
        ),
        mime: type('string').describe(
          'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
        ),
        name: type('string').describe('The name of the file or folder.'),
        parent: type('string').describe('The id of the parent folder.'),
        size: type('string').describe('Size of file or folder.'),
        type: type('string').describe('String dir for folder and string file for file.'),
        uri: type('string').describe(
          'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
        ),
      }),
    })['~standard'],
  },
})

export const postOauth21PullDoctypeHandler = defineHandler({
  form: { '~standard': DocTypeSchema['~standard'] },
  response: { '~standard': DocTypeResponseSchema['~standard'] },
})

export const postOauth21PullIssuersHandler = defineHandler({
  form: { '~standard': IssuerSchema['~standard'] },
  response: { '~standard': IssuerResponseSchema['~standard'] },
})

export const postOauth21PullParametersHandler = defineHandler({
  form: { '~standard': SearchParametersSchema['~standard'] },
  response: { '~standard': SearchParametersResponseSchema['~standard'] },
})

export const postOauth21PullPulldocumentHandler = defineHandler({
  form: { '~standard': PullDocumentSchemaSchema['~standard'] },
  response: { '~standard': type({ 'details?': type({ uri: 'string' }) })['~standard'] },
})

export const postOauth21RevokeHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The token that needs to be revoked.'),
      'token_type_hint?': type("'refresh_token' | 'access_token'").describe(
        'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
      ),
    })['~standard'],
  },
})

export const postOauth21TokenHandler = defineHandler({
  json: {
    '~standard': type({
      'Get access token using authorization code?': AccessTokenSchema,
      'Get access token using device code and OTP?': DeviceAccessTokenSchema,
      'Get access token using refresh token?': RefreshTokenSchema,
    })['~standard'],
  },
  response: { '~standard': AccessResponseSchema['~standard'] },
})

export const getOauth21UserHandler = defineHandler({
  response: {
    '~standard': type({
      'details?': type({
        digilockerid: type('string').describe(
          'A unique 36 character DigiLocker Id of the user account.',
        ),
        dob: type('string').describe(
          'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
        ),
        'eaadhar?': type("'Y' | 'N'").describe(
          'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
        ),
        gender: type("'M' | 'F' | 'T'").describe(
          'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
        ),
        name: type('string').describe('The name of the user as registered with DigiLocker.'),
        eaadhaar: 'unknown',
      }),
    })['~standard'],
  },
})

export const getOauth21XmlUriHandler = defineHandler({
  param: { '~standard': type({ uri: 'string' })['~standard'] },
})

export const getOauth22FilesIssuedHandler = defineHandler({
  response: {
    '~standard': type({
      items: type(
        type(
          type({
            date: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            description: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            doctype: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuer: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            issuerid: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'mime?': type(type({})).array(),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            parent: 'string',
            size: 'string',
            type: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            uri: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      resource: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const getOauth22XmlEaadhaarHandler = defineHandler({})

export const postSignup1DemoauthverifyHandler = defineHandler({
  form: {
    '~standard': type({
      'clientid?': type('string').describe(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
      'hmac?': type('File').describe(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
      'mobile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      'otp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The OTP provided by the user.'),
      'ts?': type('string').describe(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    })['~standard'],
  },
  response: { '~standard': DemoAuthVerifyResponseSchema['~standard'] },
})

export const postSignup2DemoauthHandler = defineHandler({
  form: {
    '~standard': type({
      'clientid?': type('string').describe(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
      'consent?': type('string').describe(
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      ),
      'demoauth?': type('string').describe(
        'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
      ),
      'dob?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.'),
      'gender?': type("'M' | 'F' | 'T'").describe(
        'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
      ),
      'hmac?': type('File').describe(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
      'mobile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      'name?': type('string').describe('This is name of the user as mentioned in Aadhaar.'),
      'ts?': type('string').describe(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
      'uid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
        ),
      'verification?': type('string').describe(
        'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
      ),
    })['~standard'],
  },
  response: { '~standard': DemoAuthResponseSchema['~standard'] },
})

export const postStatistics1CountsHandler = defineHandler({
  form: { '~standard': GetStatisticsSchema['~standard'] },
  response: { '~standard': GetStatisticsResponseSchema['~standard'] },
})
