import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessResponseSchema = v.object({
  access_token: v.pipe(
    v.string(),
    v.description('The access token that can be used to call the DigiLocker APIs.'),
    v.metadata({ examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'] }),
  ),
  digilocker_id: v.pipe(
    v.string(),
    v.description('A unique 36 character DigiLocker Id of the user account.'),
    v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
  ),
  dob: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
    ),
    v.metadata({ examples: ['31121970'] }),
  ),
  eaadhar: v.pipe(
    v.picklist(['Y', 'N']),
    v.description(
      'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
    ),
  ),
  expires_in: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The duration in seconds for which the access token is valid'),
    v.metadata({ examples: [3600] }),
  ),
  gender: v.pipe(
    v.picklist(['M', 'F', 'T']),
    v.description(
      'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the user as registered with DigiLocker.'),
    v.metadata({ examples: ['Sunil Kumar'] }),
  ),
  reference_key: v.pipe(
    v.string(),
    v.description('A unique reference of the user account.'),
    v.metadata({ examples: ['1c66bec26364cd6fefaabc6cae91840a'] }),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description(
      'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
    ),
    v.metadata({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
  ),
  scope: v.pipe(v.string(), v.description('Scope of the token.')),
  token_type: v.pipe(
    v.string(),
    v.description('The type of token which will always be Bearer.'),
    v.metadata({ examples: ['Bearer'] }),
  ),
})

export type AccessResponse = v.InferOutput<typeof AccessResponseSchema>

export const AccessTokenSchema = v.object({
  client_id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFG'] })),
  client_secret: v.pipe(v.string(), v.metadata({ examples: ['a123456abcdeghijk7890'] })),
  code: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] })),
  ),
  code_verifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['a123456abca'] }))),
  grant_type: v.literal('authorization_code'),
  redirect_uri: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['https://ndh.digitallocker.gov.in/oauth2-redirect.html'] }),
    ),
  ),
})

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AuthTokenResponseSchema = v.object({
  access_token: v.pipe(
    v.string(),
    v.description('The access token that can be used to call the\n    DigiLocker APIs.'),
    v.metadata({ examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'] }),
  ),
  expires_in: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The duration in seconds for which the access token is\n            valid.'),
    v.metadata({ examples: [3600] }),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description(
      'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
    ),
    v.metadata({ examples: ['ad6f4004cc3e53f56bda391fe485fc4d32928061'] }),
  ),
  scope: v.pipe(v.string(), v.description('Scope of the token.')),
  token_type: v.pipe(
    v.string(),
    v.description('The type of token which will always be Bearer.'),
    v.metadata({ examples: ['Bearer'] }),
  ),
})

export type AuthTokenResponse = v.InferOutput<typeof AuthTokenResponseSchema>

export const DemoAuthSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    consent: v.pipe(
      v.string(),
      v.description(
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      ),
    ),
    demoauth: v.pipe(
      v.string(),
      v.description(
        'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
      ),
    ),
    dob: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
      ),
    ),
    gender: v.pipe(
      v.picklist(['M', 'F', 'T']),
      v.description(
        'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    mobile: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      ),
    ),
    name: v.pipe(v.string(), v.description('This is name of the user as mentioned in Aadhaar.')),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
    uid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      ),
    ),
    verification: v.pipe(
      v.string(),
      v.description(
        'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
      ),
    ),
  }),
)

export type DemoAuth = v.InferOutput<typeof DemoAuthSchema>

export const DemoAuthResponseSchema = v.partial(
  v.object({
    details: v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The access token that can be used to call the DigiLocker APIs.'),
        v.metadata({ examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'] }),
      ),
      expires_in: v.pipe(
        v.string(),
        v.description('The duration in seconds for which the access token is valid.'),
        v.metadata({ examples: [3600] }),
      ),
      mobile: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The masked mobile number of the user on which the OTP has been sent.           ',
        ),
        v.metadata({ examples: ['******3712'] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
        ),
        v.metadata({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
      ),
      scope: v.pipe(
        v.string(),
        v.description('Scope of the token'),
        v.metadata({ examples: [''] }),
      ),
      token_type: v.pipe(
        v.string(),
        v.description('The type of token which will always be Bearer.'),
        v.metadata({ examples: ['Bearer'] }),
      ),
    }),
  }),
)

export type DemoAuthResponse = v.InferOutput<typeof DemoAuthResponseSchema>

export const DemoAuthVerifySchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    mobile: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      ),
    ),
    otp: v.pipe(v.pipe(v.number(), v.integer()), v.description('The OTP provided by the user.')),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
  }),
)

export type DemoAuthVerify = v.InferOutput<typeof DemoAuthVerifySchema>

export const DemoAuthVerifyResponseSchema = v.partial(
  v.object({
    details: v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The access token that can be used to call the DigiLocker APIs.'),
        v.metadata({ examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'] }),
      ),
      expires_in: v.pipe(
        v.string(),
        v.description('The duration in seconds for which the access token is valid.'),
        v.metadata({ examples: [3600] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
        ),
        v.metadata({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
      ),
      scope: v.pipe(
        v.string(),
        v.description('Scope of the token'),
        v.metadata({ examples: [''] }),
      ),
      token_type: v.pipe(
        v.string(),
        v.description('The type of token which will always be Bearer.'),
        v.metadata({ examples: ['Bearer'] }),
      ),
    }),
  }),
)

export type DemoAuthVerifyResponse = v.InferOutput<typeof DemoAuthVerifyResponseSchema>

export const DeviceAccessTokenSchema = v.partial(
  v.object({
    client_id: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    device_code: v.pipe(
      v.string(),
      v.description(
        'The device verification code. The device_code field from Get Device Code Response.',
      ),
    ),
    dl_otp: v.pipe(v.string(), v.description('The OTP collected from the user')),
    grant_type: v.pipe(
      v.string(),
      v.description(
        'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
      ),
      v.metadata({ examples: ['urn:ietf:params:oauth:grant-type:device_code'] }),
    ),
  }),
)

export type DeviceAccessToken = v.InferOutput<typeof DeviceAccessTokenSchema>

export const DeviceAuthorizationCodeSchema = v.partial(
  v.object({
    client_id: v.string(),
    dl_mobile: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
      ),
    ),
    dl_username: v.pipe(
      v.string(),
      v.description(
        'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
      ),
    ),
    response_type: v.pipe(
      v.string(),
      v.description('The parameter must be set to device_code.'),
      v.metadata({ examples: ['device_code'] }),
    ),
  }),
)

export type DeviceAuthorizationCode = v.InferOutput<typeof DeviceAuthorizationCodeSchema>

export const DeviceAuthorizationCodeResponseSchema = v.object({
  device_code: v.pipe(
    v.string(),
    v.description('The device verification code.'),
    v.metadata({ examples: ['74tq5miHKB'] }),
  ),
  dl_masked_email: v.pipe(
    v.string(),
    v.description('The masked email on which the OTP is sent.'),
    v.metadata({ examples: ['xxxxxx@gmail.com'] }),
  ),
  dl_masked_mobile: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The masked mobile number on which the OTP is sent.'),
    v.metadata({ examples: ['XXXXXX1234'] }),
  ),
  expires_in: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The duration in seconds for which the code is valid.'),
    v.metadata({ examples: [600] }),
  ),
})

export type DeviceAuthorizationCodeResponse = v.InferOutput<
  typeof DeviceAuthorizationCodeResponseSchema
>

export const DocTypeSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    orgid: v.pipe(
      v.string(),
      v.description(
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
      ),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
  }),
)

export type DocType = v.InferOutput<typeof DocTypeSchema>

export const DocTypeResponseSchema = v.object({
  documents: v.pipe(
    v.array(
      v.object({
        description: v.pipe(v.string(), v.minCodePoints(1)),
        doctype: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type DocTypeResponse = v.InferOutput<typeof DocTypeResponseSchema>

export const EaadharXamlSchemaSchema = v.object({
  KycRes: v.object({
    Rar: v.pipe(v.string(), v.minCodePoints(1)),
    Signature: v.object({
      KeyInfo: v.object({
        X509Data: v.object({
          X509Certificate: v.pipe(v.string(), v.minCodePoints(1)),
          X509SubjectName: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      }),
      SignatureValue: v.pipe(v.string(), v.minCodePoints(1)),
      SignedInfo: v.object({
        CanonicalizationMethod: v.object({ Algorithm: v.pipe(v.string(), v.minCodePoints(1)) }),
        Reference: v.object({
          DigestMethod: v.object({ Algorithm: v.pipe(v.string(), v.minCodePoints(1)) }),
          DigestValue: v.pipe(v.string(), v.minCodePoints(1)),
          Transforms: v.object({
            Transform: v.object({ Algorithm: v.pipe(v.string(), v.minCodePoints(1)) }),
          }),
          URI: v.string(),
        }),
        SignatureMethod: v.object({ Algorithm: v.pipe(v.string(), v.minCodePoints(1)) }),
      }),
      xmlns: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    UidData: v.object({
      LData: v.object({
        co: v.pipe(v.string(), v.minCodePoints(1)),
        country: v.pipe(v.string(), v.minCodePoints(1)),
        dist: v.pipe(v.string(), v.minCodePoints(1)),
        lang: v.pipe(v.string(), v.minCodePoints(1)),
        lm: v.pipe(v.string(), v.minCodePoints(1)),
        loc: v.pipe(v.string(), v.minCodePoints(1)),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        pc: v.pipe(v.string(), v.minCodePoints(1)),
        state: v.pipe(v.string(), v.minCodePoints(1)),
        vtc: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      Pht: v.pipe(v.string(), v.minCodePoints(1)),
      Poa: v.object({
        co: v.pipe(v.string(), v.minCodePoints(1)),
        country: v.pipe(v.string(), v.minCodePoints(1)),
        dist: v.pipe(v.string(), v.minCodePoints(1)),
        lm: v.pipe(v.string(), v.minCodePoints(1)),
        loc: v.pipe(v.string(), v.minCodePoints(1)),
        pc: v.pipe(v.string(), v.minCodePoints(1)),
        state: v.pipe(v.string(), v.minCodePoints(1)),
        vtc: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      Poi: v.object({
        dob: v.pipe(v.string(), v.minCodePoints(1)),
        gender: v.pipe(v.string(), v.minCodePoints(1)),
        name: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      Prn: v.object({
        text: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      tkn: v.pipe(v.string(), v.minCodePoints(1)),
      uid: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    code: v.pipe(v.string(), v.minCodePoints(1)),
    ret: v.pipe(v.string(), v.minCodePoints(1)),
    ts: v.pipe(v.string(), v.minCodePoints(1)),
    ttl: v.pipe(v.string(), v.minCodePoints(1)),
    txn: v.pipe(v.string(), v.minCodePoints(1)),
  }),
})

export type EaadharXamlSchema = v.InferOutput<typeof EaadharXamlSchemaSchema>

export const FileUploadSchema = v.partial(
  v.object({
    'Content-Type': v.pipe(
      v.string(),
      v.description(
        'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
      ),
    ),
  }),
)

export type FileUpload = v.InferOutput<typeof FileUploadSchema>

export const FileUploadResponseSchema = v.partial(
  v.object({
    details: v.object({
      Path: v.pipe(
        v.string(),
        v.description('The destination path of the file in DigiLocker including filename.'),
      ),
      size: v.pipe(v.string(), v.description('Size of file.')),
    }),
  }),
)

export type FileUploadResponse = v.InferOutput<typeof FileUploadResponseSchema>

export const GetStatisticsSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
  }),
)

export type GetStatistics = v.InferOutput<typeof GetStatisticsSchema>

export const GetStatisticsResponseSchema = v.pipe(
  v.looseObject({
    authentic_documents: v.pipe(
      v.string(),
      v.description('Count of authentic documents available through DigiLocker.'),
      v.metadata({ examples: ['3520475277'] }),
    ),
    count_as_on: v.pipe(
      v.string(),
      v.description('The date on which this statistics is generated.'),
      v.metadata({ examples: ['31072019'] }),
    ),
    issuers: v.pipe(
      v.string(),
      v.description('Count of issuer organizations registered on DigiLocker.'),
      v.metadata({ examples: ['134'] }),
    ),
    monthwise_registations: v.pipe(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of cumulative user registrations in the given month.'),
            v.metadata({ examples: ['124794'] }),
          ),
          details2: v.partial(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Count of cumulative user registrations in the given month.'),
                v.metadata({ examples: ['124794'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique id of the list item.'),
                v.metadata({ examples: ['18496'] }),
              ),
              month: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Month of the year in numeric format with January as 1'),
                v.metadata({ examples: ['5'] }),
              ),
              year: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Year in YYYY format'),
                v.metadata({ examples: ['2018'] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique id of the list item.'),
            v.metadata({ examples: ['18496'] }),
          ),
          month: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Month of the year in numeric format with January as 1'),
            v.metadata({ examples: ['5'] }),
          ),
          year: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Year in YYYY format'),
            v.metadata({ examples: ['2018'] }),
          ),
        }),
      ),
      v.description('List of last 12 months cumulative user registrations'),
    ),
    requestors: v.pipe(
      v.string(),
      v.description('Count of requester organizations registered on DigiLocker.'),
      v.metadata({ examples: ['45'] }),
    ),
    users: v.pipe(
      v.string(),
      v.description('Count of registered users on DigiLocker.'),
      v.metadata({ examples: ['25873490'] }),
    ),
    yearwise_authentic_documents: v.pipe(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of cumulative user authentic documents in\n  the given year.'),
            v.metadata({ examples: ['10134567'] }),
          ),
          details: v.partial(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Count of cumulative user authentic documents in the given year.'),
                v.metadata({ examples: ['1000548093'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique id of the list item.'),
                v.metadata({ examples: ['18350'] }),
              ),
              year: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Year in YYYY format.'),
                v.metadata({ examples: ['2017'] }),
              ),
            }),
          ),
          details1: v.partial(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Count of cumulative user authentic documents in the given year.'),
                v.metadata({ examples: ['2410543684'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique id of the list item.'),
                v.metadata({ examples: ['18354'] }),
              ),
              year: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Year in YYYY format.'),
                v.metadata({ examples: ['2018'] }),
              ),
            }),
          ),
          details2: v.partial(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Count of cumulative user authentic documents in the given year.  '),
                v.metadata({ examples: ['3520475277'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique id of the list item.'),
                v.metadata({ examples: ['18567'] }),
              ),
              year: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Year in YYYY format.'),
                v.metadata({ examples: ['2019'] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique id of the list item.'),
            v.metadata({ examples: ['18347'] }),
          ),
          year: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Year in YYYY format.'),
            v.metadata({ examples: ['2016'] }),
          ),
        }),
      ),
      v.description('List of cumulative year-wise counts of authentic documents in DigiLocker.'),
    ),
  }),
  v.check((input) => ['id', 'month', 'year', 'count'].every((key) => key in input)),
)

export type GetStatisticsResponse = v.InferOutput<typeof GetStatisticsResponseSchema>

export const IssuerSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
  }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const IssuerResponseSchema = v.object({
  issuers: v.pipe(
    v.array(
      v.object({
        categories: v.pipe(v.string(), v.minCodePoints(1)),
        description: v.string(),
        issuerid: v.pipe(v.string(), v.minCodePoints(1)),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        orgid: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type IssuerResponse = v.InferOutput<typeof IssuerResponseSchema>

export const PullDocumentSchemaSchema = v.partial(
  v.object({
    chasis_no: v.pipe(
      v.string(),
      v.description(
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
      ),
    ),
    consent: v.pipe(
      v.string(),
      v.description(
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      ),
    ),
    doctype: v.pipe(
      v.string(),
      v.description('A 5 character unique document type provided by DigiLocker.'),
    ),
    orgid: v.pipe(
      v.string(),
      v.description(
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
      ),
    ),
    reg_no: v.pipe(
      v.string(),
      v.description(
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
      ),
    ),
  }),
)

export type PullDocumentSchema = v.InferOutput<typeof PullDocumentSchemaSchema>

export const PushUriSchema = v.partial(
  v.object({
    action: v.pipe(
      v.string(),
      v.description(
        'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
      ),
    ),
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    digilockerid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
      ),
    ),
    docid: v.pipe(
      v.string(),
      v.description(
        'A unique number of the document. This id will be unique within the document type issued by the issuer.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    issuedate: v.pipe(
      v.string(),
      v.description('The issue date of the document in DDMMYYYY format.'),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
    uri: v.pipe(v.string(), v.description('This is the unique identifier of the document.')),
    validfrom: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
      ),
    ),
    validto: v.pipe(
      v.string(),
      v.description('The expiry date of the document in DDMMYYYY format.'),
    ),
  }),
)

export type PushUri = v.InferOutput<typeof PushUriSchema>

export const RefreshAccessTokenSchema = v.object({
  grant_type: v.pipe(v.string(), v.metadata({ examples: ['refresh_token'] })),
  refresh_Token: v.pipe(
    v.string(),
    v.metadata({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
  ),
})

export type RefreshAccessToken = v.InferOutput<typeof RefreshAccessTokenSchema>

export const RefreshTokenSchema = v.object({
  client_id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFG'] })),
  client_secret: v.pipe(v.string(), v.metadata({ examples: ['a123456abcdeghijk7890'] })),
  grant_type: v.literal('refresh_token'),
  refresh_token: v.pipe(
    v.string(),
    v.metadata({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] }),
  ),
})

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const Response1Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_inactive')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response1 = v.InferOutput<typeof Response1Schema>

export const Response10Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('mobile_exists')),
    error_description: v.pipe(
      v.string(),
      v.description('A DigiLocker account already exists with this mobile number.'),
    ),
  }),
)

export type Response10 = v.InferOutput<typeof Response10Schema>

export const Response11Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('auth_failure')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
      ),
    ),
  }),
)

export type Response11 = v.InferOutput<typeof Response11Schema>

export const Response12Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_parameter')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
      ),
    ),
  }),
)

export type Response12 = v.InferOutput<typeof Response12Schema>

export const Response13Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_configerror')),
    error_description: v.pipe(
      v.string(),
      v.description('The issuer service is not available. Please contact DigiLocker support.'),
    ),
  }),
)

export type Response13 = v.InferOutput<typeof Response13Schema>

export const Response14Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_orgid')),
    error_description: v.pipe(
      v.string(),
      v.description('The orgid parameter is missing or invalid.'),
    ),
  }),
)

export type Response14 = v.InferOutput<typeof Response14Schema>

export const Response15Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_doctype')),
    error_description: v.pipe(
      v.string(),
      v.description('The doctype parameter is missing or invalid.'),
    ),
  }),
)

export type Response15 = v.InferOutput<typeof Response15Schema>

export const Response16Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('pull_response_pending')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
      ),
    ),
  }),
)

export type Response16 = v.InferOutput<typeof Response16Schema>

export const Response17Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('uri_exists')),
    error_description: v.pipe(
      v.string(),
      v.description('This document already exists in your Issued Documents.'),
    ),
  }),
)

export type Response17 = v.InferOutput<typeof Response17Schema>

export const Response18Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('aadhaar_not_linked')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
      ),
    ),
  }),
)

export type Response18 = v.InferOutput<typeof Response18Schema>

export const Response2Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_unpublished')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response2 = v.InferOutput<typeof Response2Schema>

export const Response3Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_unresponsive')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response3 = v.InferOutput<typeof Response3Schema>

export const Response4Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_configerror')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response4 = v.InferOutput<typeof Response4Schema>

export const Response5Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_resperror')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response5 = v.InferOutput<typeof Response5Schema>

export const Response6Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('repository_service_exception')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type Response6 = v.InferOutput<typeof Response6Schema>

export const Response7Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('parameter_missing')),
    error_description: v.pipe(
      v.string(),
      v.description('One or more of the mandatory parameters is missing'),
    ),
  }),
)

export type Response7 = v.InferOutput<typeof Response7Schema>

export const Response8Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_ts')),
    error_description: v.pipe(v.string(), v.description('Timestamp parameter is invalid')),
  }),
)

export type Response8 = v.InferOutput<typeof Response8Schema>

export const Response9Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('hmac_mismatch')),
    error_description: v.pipe(v.string(), v.description('HMAC does not match')),
  }),
)

export type Response9 = v.InferOutput<typeof Response9Schema>

export const ResponseFiveSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('otp_error')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'OTP could not be sent as the account may not have a valid mobile or a valid email.',
      ),
    ),
  }),
)

export type ResponseFive = v.InferOutput<typeof ResponseFiveSchema>

export const ResponseFourSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('multiple_mobile_accounts')),
    error_description: v.pipe(
      v.string(),
      v.description(
        'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
      ),
    ),
  }),
)

export type ResponseFour = v.InferOutput<typeof ResponseFourSchema>

export const ResponseOneSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_response_type')),
    error_description: v.pipe(v.string(), v.description('The response_type parameter is invalid')),
  }),
)

export type ResponseOne = v.InferOutput<typeof ResponseOneSchema>

export const ResponseSevenSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('partner_service_unresponsive')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type ResponseSeven = v.InferOutput<typeof ResponseSevenSchema>

export const ResponseSixSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('unexpected_error')),
    error_description: v.pipe(v.string(), v.description('Internal server error')),
  }),
)

export type ResponseSix = v.InferOutput<typeof ResponseSixSchema>

export const ResponseThreeSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_mobile')),
    error_description: v.pipe(v.string(), v.description('The dl_mobile parameter is invalid')),
  }),
)

export type ResponseThree = v.InferOutput<typeof ResponseThreeSchema>

export const ResponseTwoSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('invalid_username')),
    error_description: v.pipe(v.string(), v.description('The dl_username parameter is invalid')),
  }),
)

export type ResponseTwo = v.InferOutput<typeof ResponseTwoSchema>

export const SearchParametersSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    doctype: v.pipe(
      v.string(),
      v.description('A 5 character unique document type provided by DigiLocker.'),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    orgid: v.pipe(
      v.string(),
      v.description(
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
      ),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
  }),
)

export type SearchParameters = v.InferOutput<typeof SearchParametersSchema>

export const SearchParametersResponseSchema = v.pipe(
  v.array(
    v.object({
      example: v.pipe(v.string(), v.minCodePoints(1)),
      label: v.pipe(v.string(), v.minCodePoints(1)),
      paramname: v.pipe(v.string(), v.minCodePoints(1)),
      valuelist: v.optional(v.any()),
    }),
  ),
  v.minLength(1),
  v.check((input) => new Set(input).size === input.length),
)

export type SearchParametersResponse = v.InferOutput<typeof SearchParametersResponseSchema>

export const VerifyAccountSchema = v.partial(
  v.object({
    clientid: v.pipe(
      v.string(),
      v.description(
        'Provide the client id that was created during the application registration process on Partners Portal.',
      ),
    ),
    hmac: v.pipe(
      v.file(),
      v.description(
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      ),
    ),
    mobile: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      ),
    ),
    ts: v.pipe(
      v.string(),
      v.description(
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      ),
    ),
    uid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      ),
    ),
  }),
)

export type VerifyAccount = v.InferOutput<typeof VerifyAccountSchema>

export const VerifyAccountResponseSchema = v.object({
  digilockerid: v.pipe(
    v.string(),
    v.description('A unique 36 character DigiLocker Id of the user account.'),
    v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
  ),
  registered: v.pipe(
    v.string(),
    v.description(
      'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
    ),
    v.metadata({ examples: ['true'] }),
  ),
})

export type VerifyAccountResponse = v.InferOutput<typeof VerifyAccountResponseSchema>

export const XMLFormatSchemaSchema = v.object({
  CertificateData: v.array(v.partial(v.object({}))),
  Signature: v.object({
    KeyInfo: v.partial(v.object({ X509Data: v.any() })),
    SignatureValue: v.optional(v.any()),
    SignedInfo: v.optional(v.any()),
  }),
})

export type XMLFormatSchema = v.InferOutput<typeof XMLFormatSchemaSchema>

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
  form: v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
        ),
      ),
      clientid: v.pipe(
        v.string(),
        v.description(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
      ),
      digilockerid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
        ),
      ),
      docid: v.pipe(
        v.string(),
        v.description(
          'A unique number of the document. This id will be unique within the document type issued by the issuer.',
        ),
      ),
      hmac: v.pipe(
        v.file(),
        v.description(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
      ),
      issuedate: v.pipe(
        v.string(),
        v.description('The issue date of the document in DDMMYYYY format.'),
      ),
      ts: v.pipe(
        v.string(),
        v.description(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
      ),
      uri: v.pipe(v.string(), v.description('This is the unique identifier of the document.')),
      validfrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
        ),
      ),
      validto: v.pipe(
        v.string(),
        v.description('The expiry date of the document in DDMMYYYY format.'),
      ),
    }),
  ),
  response: v.any(),
})

export const postAccount2VerifyHandler = defineHandler({
  form: v.partial(
    v.object({
      clientid: v.pipe(
        v.string(),
        v.description(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
      ),
      hmac: v.pipe(
        v.file(),
        v.description(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
      ),
      mobile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      ),
      ts: v.pipe(
        v.string(),
        v.description(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
      ),
      uid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
        ),
      ),
    }),
  ),
  response: VerifyAccountResponseSchema,
})

export const getOauth21AuthorizeHandler = defineHandler({
  query: v.object({
    client_id: v.optional(v.string()),
    response_type: v.string(),
    redirect_uri: v.string(),
    state: v.string(),
    Code_challenge: v.optional(
      v.pipe(
        v.partial(v.object({ parameter: v.picklist(['Base64URL', 'SHA256']) })),
        v.metadata({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] }),
      ),
    ),
    Code_challenge_method: v.optional(v.partial(v.object({ parameter: v.literal('S256') }))),
    dl_flow: v.optional(v.string()),
    Verified_mobile: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      details: v.object({
        access_token: v.string(),
        expires_in: v.pipe(v.number(), v.integer()),
        scope: v.string(),
        token_type: v.string(),
      }),
    }),
  ),
})

export const postOauth21CodeHandler = defineHandler({
  json: DeviceAuthorizationCodeSchema,
  response: DeviceAuthorizationCodeResponseSchema,
})

export const postOauth21FileUploadHandler = defineHandler({
  header: v.partial(v.object({ path: v.string(), hmac: v.string() })),
  response: FileUploadResponseSchema,
})

export const getOauth21FileUriHandler = defineHandler({ param: v.object({ uri: v.string() }) })

export const getOauth21FilesIndexHandler = defineHandler({
  response: v.object({
    directory: v.pipe(v.string(), v.minCodePoints(1)),
    items: v.pipe(
      v.array(
        v.object({
          date: v.pipe(v.string(), v.minCodePoints(1)),
          description: v.string(),
          id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [189079894] })),
          issuer: v.string(),
          mime: v.string(),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          parent: v.pipe(v.string(), v.minCodePoints(1)),
          size: v.pipe(v.string(), v.minCodePoints(1)),
          type: v.pipe(v.string(), v.minCodePoints(1)),
          uri: v.string(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
})

export const getOauth21FilesIssuedHandler = defineHandler({
  response: v.partial(
    v.object({
      details: v.object({
        date: v.pipe(
          v.string(),
          v.description(
            'This contains the date on which the certificate was last modified in DigiLocker.',
          ),
          v.metadata({ examples: ['2015-05-12T15:50:38Z'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          ),
          v.metadata({ examples: ['Class XII Marksheet'] }),
        ),
        doctype: v.pipe(
          v.string(),
          v.description('A 5 character unique document type provided by DigiLocker.'),
          v.metadata({ examples: ['HSCER'] }),
        ),
        issuer: v.pipe(
          v.string(),
          v.description('The name of the issuer.'),
          v.metadata({ examples: ['CBSE'] }),
        ),
        issuerid: v.pipe(
          v.string(),
          v.description('Unique DigiLocker issuer id as mentioned in the URI.'),
          v.metadata({ examples: ['in.gov.cbse'] }),
        ),
        mime: v.pipe(
          v.string(),
          v.description(
            'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
          ),
          v.metadata({ examples: ['application/pdf'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the certificate.'),
          v.metadata({ examples: ['Class XII Marksheet'] }),
        ),
        parent: v.pipe(
          v.string(),
          v.description('This will be blank.'),
          v.metadata({ examples: [' '] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('This will be blank.'),
          v.metadata({ examples: [' '] }),
        ),
        type: v.pipe(v.string(), v.description('String file.'), v.metadata({ examples: ['file'] })),
        uri: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
          ),
          v.metadata({ examples: ['in.gov.cbse-HSCER-201412345678'] }),
        ),
      }),
    }),
  ),
})

export const getOauth21FilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      details: v.object({
        date: v.pipe(
          v.string(),
          v.description('This contains the date of file upload in case of self uploaded documents'),
          v.metadata({ examples: ['2015-05-12T15:50:38Z'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          ),
          v.metadata({ examples: [''] }),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id if this item is a folder.'),
          v.metadata({ examples: ['5678'] }),
        ),
        issuer: v.pipe(
          v.string(),
          v.description(
            'The name of the issuer. This is blank in case of uploaded documents and folders.',
          ),
          v.metadata({ examples: [''] }),
        ),
        mime: v.pipe(
          v.string(),
          v.description(
            'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
          ),
          v.metadata({ examples: [''] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the file or folder.'),
          v.metadata({ examples: ['My Documents'] }),
        ),
        parent: v.pipe(
          v.string(),
          v.description('The id of the parent folder.'),
          v.metadata({ examples: ['1234'] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('Size of file or folder.'),
          v.metadata({ examples: ['366481'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('String dir for folder and string file for file.'),
          v.metadata({ examples: ['dir'] }),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
          ),
          v.metadata({ examples: [''] }),
        ),
      }),
    }),
  ),
})

export const postOauth21PullDoctypeHandler = defineHandler({
  form: DocTypeSchema,
  response: DocTypeResponseSchema,
})

export const postOauth21PullIssuersHandler = defineHandler({
  form: IssuerSchema,
  response: IssuerResponseSchema,
})

export const postOauth21PullParametersHandler = defineHandler({
  form: SearchParametersSchema,
  response: SearchParametersResponseSchema,
})

export const postOauth21PullPulldocumentHandler = defineHandler({
  form: PullDocumentSchemaSchema,
  response: v.partial(v.object({ details: v.object({ uri: v.string() }) })),
})

export const postOauth21RevokeHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('The token that needs to be revoked.')),
    token_type_hint: v.optional(
      v.pipe(
        v.picklist(['refresh_token', 'access_token']),
        v.description(
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        ),
      ),
    ),
  }),
})

export const postOauth21TokenHandler = defineHandler({
  json: v.partial(
    v.object({
      'Get access token using authorization code': AccessTokenSchema,
      'Get access token using device code and OTP': DeviceAccessTokenSchema,
      'Get access token using refresh token': RefreshTokenSchema,
    }),
  ),
  response: AccessResponseSchema,
})

export const getOauth21UserHandler = defineHandler({
  response: v.partial(
    v.object({
      details: v.pipe(
        v.looseObject({
          digilockerid: v.pipe(
            v.string(),
            v.description('A unique 36 character DigiLocker Id of the user account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
          ),
          dob: v.pipe(
            v.string(),
            v.description(
              'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
            ),
            v.metadata({ examples: ['31121970'] }),
          ),
          eaadhar: v.optional(
            v.pipe(
              v.picklist(['Y', 'N']),
              v.description(
                'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
              ),
            ),
          ),
          gender: v.pipe(
            v.picklist(['M', 'F', 'T']),
            v.description(
              'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the user as registered with DigiLocker.'),
            v.metadata({ examples: ['Sunil Kumar'] }),
          ),
        }),
        v.check((input) => ['eaadhaar'].every((key) => key in input)),
      ),
    }),
  ),
})

export const getOauth21XmlUriHandler = defineHandler({ param: v.object({ uri: v.string() }) })

export const getOauth22FilesIssuedHandler = defineHandler({
  response: v.object({
    items: v.pipe(
      v.array(
        v.object({
          date: v.pipe(v.string(), v.minCodePoints(1)),
          description: v.pipe(v.string(), v.minCodePoints(1)),
          doctype: v.pipe(v.string(), v.minCodePoints(1)),
          issuer: v.pipe(v.string(), v.minCodePoints(1)),
          issuerid: v.pipe(v.string(), v.minCodePoints(1)),
          mime: v.optional(v.array(v.partial(v.object({})))),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          parent: v.string(),
          size: v.string(),
          type: v.pipe(v.string(), v.minCodePoints(1)),
          uri: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    resource: v.pipe(v.string(), v.minCodePoints(1)),
  }),
})

export const getOauth22XmlEaadhaarHandler = defineHandler({})

export const postSignup1DemoauthverifyHandler = defineHandler({
  form: v.partial(
    v.object({
      clientid: v.pipe(
        v.string(),
        v.description(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
      ),
      hmac: v.pipe(
        v.file(),
        v.description(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
      ),
      mobile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      ),
      otp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The OTP provided by the user.'),
      ),
      ts: v.pipe(
        v.string(),
        v.description(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
      ),
    }),
  ),
  response: DemoAuthVerifyResponseSchema,
})

export const postSignup2DemoauthHandler = defineHandler({
  form: v.partial(
    v.object({
      clientid: v.pipe(
        v.string(),
        v.description(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
      ),
      consent: v.pipe(
        v.string(),
        v.description(
          'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
        ),
      ),
      demoauth: v.pipe(
        v.string(),
        v.description(
          'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
        ),
      ),
      dob: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
        ),
      ),
      gender: v.pipe(
        v.picklist(['M', 'F', 'T']),
        v.description(
          'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
        ),
      ),
      hmac: v.pipe(
        v.file(),
        v.description(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
      ),
      mobile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
        ),
      ),
      name: v.pipe(v.string(), v.description('This is name of the user as mentioned in Aadhaar.')),
      ts: v.pipe(
        v.string(),
        v.description(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
      ),
      uid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
        ),
      ),
      verification: v.pipe(
        v.string(),
        v.description(
          'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
        ),
      ),
    }),
  ),
  response: DemoAuthResponseSchema,
})

export const postStatistics1CountsHandler = defineHandler({
  form: GetStatisticsSchema,
  response: GetStatisticsResponseSchema,
})
