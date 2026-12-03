import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The access token that can be used to call the DigiLocker APIs.',
    jsonSchemaExamples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
  }),
  digilocker_id: Schema.String.annotate({
    description: 'A unique 36 character DigiLocker Id of the user account.',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
  }),
  dob: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
    jsonSchemaExamples: ['31121970'],
  }),
  eaadhar: Schema.Literals(['Y', 'N']).annotate({
    description:
      'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
  }),
  expires_in: Schema.Union([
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
    )
    .annotate({
      description: 'The duration in seconds for which the access token is valid',
      jsonSchemaExamples: [3600],
    }),
  gender: Schema.Literals(['M', 'F', 'T']).annotate({
    description:
      'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
  }),
  name: Schema.String.annotate({
    description: 'The name of the user as registered with DigiLocker.',
    jsonSchemaExamples: ['Sunil Kumar'],
  }),
  reference_key: Schema.String.annotate({
    description: 'A unique reference of the user account.',
    jsonSchemaExamples: ['1c66bec26364cd6fefaabc6cae91840a'],
  }),
  refresh_token: Schema.String.annotate({
    description:
      'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
    jsonSchemaExamples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
  }),
  scope: Schema.String.annotate({ description: 'Scope of the token.' }),
  token_type: Schema.String.annotate({
    description: 'The type of token which will always be Bearer.',
    jsonSchemaExamples: ['Bearer'],
  }),
})

export type AccessResponse = Schema.Schema.Type<typeof AccessResponseSchema>

export const AccessTokenSchema = Schema.Struct({
  client_id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFG'] }),
  client_secret: Schema.String.annotate({ jsonSchemaExamples: ['a123456abcdeghijk7890'] }),
  code: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] }),
  ),
  code_verifier: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['a123456abca'] }),
  ),
  grant_type: Schema.Literal('authorization_code'),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://ndh.digitallocker.gov.in/oauth2-redirect.html'],
    }),
  ),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AuthTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The access token that can be used to call the\n    DigiLocker APIs.',
    jsonSchemaExamples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
  }),
  expires_in: Schema.Union([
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
    )
    .annotate({
      description: 'The duration in seconds for which the access token is\n            valid.',
      jsonSchemaExamples: [3600],
    }),
  refresh_token: Schema.String.annotate({
    description:
      'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
    jsonSchemaExamples: ['ad6f4004cc3e53f56bda391fe485fc4d32928061'],
  }),
  scope: Schema.String.annotate({ description: 'Scope of the token.' }),
  token_type: Schema.String.annotate({
    description: 'The type of token which will always be Bearer.',
    jsonSchemaExamples: ['Bearer'],
  }),
})

export type AuthTokenResponse = Schema.Schema.Type<typeof AuthTokenResponseSchema>

export const DemoAuthSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  consent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    }),
  ),
  demoauth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
    }),
  ),
  dob: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['M', 'F', 'T']).annotate({
      description:
        'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is name of the user as mentioned in Aadhaar.' }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  verification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
    }),
  ),
})

export type DemoAuth = Schema.Schema.Type<typeof DemoAuthSchema>

export const DemoAuthResponseSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description: 'The access token that can be used to call the DigiLocker APIs.',
        jsonSchemaExamples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
      }),
      expires_in: Schema.String.annotate({
        description: 'The duration in seconds for which the access token is valid.',
        jsonSchemaExamples: [3600],
      }),
      mobile: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The masked mobile number of the user on which the OTP has been sent.           ',
        jsonSchemaExamples: ['******3712'],
      }),
      refresh_token: Schema.String.annotate({
        description:
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
        jsonSchemaExamples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
      }),
      scope: Schema.String.annotate({
        description: 'Scope of the token',
        jsonSchemaExamples: [''],
      }),
      token_type: Schema.String.annotate({
        description: 'The type of token which will always be Bearer.',
        jsonSchemaExamples: ['Bearer'],
      }),
    }),
  ),
})

export type DemoAuthResponse = Schema.Schema.Type<typeof DemoAuthResponseSchema>

export const DemoAuthVerifySchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  otp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The OTP provided by the user.' }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export type DemoAuthVerify = Schema.Schema.Type<typeof DemoAuthVerifySchema>

export const DemoAuthVerifyResponseSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description: 'The access token that can be used to call the DigiLocker APIs.',
        jsonSchemaExamples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
      }),
      expires_in: Schema.String.annotate({
        description: 'The duration in seconds for which the access token is valid.',
        jsonSchemaExamples: [3600],
      }),
      refresh_token: Schema.String.annotate({
        description:
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
        jsonSchemaExamples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
      }),
      scope: Schema.String.annotate({
        description: 'Scope of the token',
        jsonSchemaExamples: [''],
      }),
      token_type: Schema.String.annotate({
        description: 'The type of token which will always be Bearer.',
        jsonSchemaExamples: ['Bearer'],
      }),
    }),
  ),
})

export type DemoAuthVerifyResponse = Schema.Schema.Type<typeof DemoAuthVerifyResponseSchema>

export const DeviceAccessTokenSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  device_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The device verification code. The device_code field from Get Device Code Response.',
    }),
  ),
  dl_otp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The OTP collected from the user' }),
  ),
  grant_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:grant-type:device_code'],
    }),
  ),
})

export type DeviceAccessToken = Schema.Schema.Type<typeof DeviceAccessTokenSchema>

export const DeviceAuthorizationCodeSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  dl_mobile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
    }),
  ),
  dl_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
    }),
  ),
  response_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The parameter must be set to device_code.',
      jsonSchemaExamples: ['device_code'],
    }),
  ),
})

export type DeviceAuthorizationCode = Schema.Schema.Type<typeof DeviceAuthorizationCodeSchema>

export const DeviceAuthorizationCodeResponseSchema = Schema.Struct({
  device_code: Schema.String.annotate({
    description: 'The device verification code.',
    jsonSchemaExamples: ['74tq5miHKB'],
  }),
  dl_masked_email: Schema.String.annotate({
    description: 'The masked email on which the OTP is sent.',
    jsonSchemaExamples: ['xxxxxx@gmail.com'],
  }),
  dl_masked_mobile: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The masked mobile number on which the OTP is sent.',
    jsonSchemaExamples: ['XXXXXX1234'],
  }),
  expires_in: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The duration in seconds for which the code is valid.',
    jsonSchemaExamples: [600],
  }),
})

export type DeviceAuthorizationCodeResponse = Schema.Schema.Type<
  typeof DeviceAuthorizationCodeResponseSchema
>

export const DocTypeSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  orgid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export type DocType = Schema.Schema.Type<typeof DocTypeSchema>

export const DocTypeResponseSchema = Schema.Struct({
  documents: Schema.Array(
    Schema.Struct({
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      doctype: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
})

export type DocTypeResponse = Schema.Schema.Type<typeof DocTypeResponseSchema>

export const EaadharXamlSchemaSchema = Schema.Struct({
  KycRes: Schema.Struct({
    Rar: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    Signature: Schema.Struct({
      KeyInfo: Schema.Struct({
        X509Data: Schema.Struct({
          X509Certificate: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          X509SubjectName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      }),
      SignatureValue: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      SignedInfo: Schema.Struct({
        CanonicalizationMethod: Schema.Struct({
          Algorithm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
        Reference: Schema.Struct({
          DigestMethod: Schema.Struct({
            Algorithm: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          }),
          DigestValue: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          Transforms: Schema.Struct({
            Transform: Schema.Struct({
              Algorithm: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }),
          URI: Schema.String,
        }),
        SignatureMethod: Schema.Struct({
          Algorithm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      }),
      xmlns: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    UidData: Schema.Struct({
      LData: Schema.Struct({
        co: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        dist: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        lang: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        lm: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        loc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        pc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        vtc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
      Pht: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      Poa: Schema.Struct({
        co: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        dist: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        lm: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        loc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        pc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        vtc: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
      Poi: Schema.Struct({
        dob: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        gender: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
      Prn: Schema.Struct({
        text: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
      tkn: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      uid: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    ret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    ts: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    ttl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    txn: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
})

export type EaadharXamlSchema = Schema.Schema.Type<typeof EaadharXamlSchemaSchema>

export const FileUploadSchema = Schema.Struct({
  'Content-Type': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
    }),
  ),
})

export type FileUpload = Schema.Schema.Type<typeof FileUploadSchema>

export const FileUploadResponseSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({
      Path: Schema.String.annotate({
        description: 'The destination path of the file in DigiLocker including filename.',
      }),
      size: Schema.String.annotate({ description: 'Size of file.' }),
    }),
  ),
})

export type FileUploadResponse = Schema.Schema.Type<typeof FileUploadResponseSchema>

export const GetStatisticsSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export type GetStatistics = Schema.Schema.Type<typeof GetStatisticsSchema>

export const GetStatisticsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    authentic_documents: Schema.String.annotate({
      description: 'Count of authentic documents available through DigiLocker.',
      jsonSchemaExamples: ['3520475277'],
    }),
    count_as_on: Schema.String.annotate({
      description: 'The date on which this statistics is generated.',
      jsonSchemaExamples: ['31072019'],
    }),
    issuers: Schema.String.annotate({
      description: 'Count of issuer organizations registered on DigiLocker.',
      jsonSchemaExamples: ['134'],
    }),
    monthwise_registations: Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of cumulative user registrations in the given month.',
          jsonSchemaExamples: ['124794'],
        }),
      ),
      details2: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of cumulative user registrations in the given month.',
              jsonSchemaExamples: ['124794'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique id of the list item.',
              jsonSchemaExamples: ['18496'],
            }),
          ),
          month: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Month of the year in numeric format with January as 1',
              jsonSchemaExamples: ['5'],
            }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Year in YYYY format',
              jsonSchemaExamples: ['2018'],
            }),
          ),
        }),
      ),
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique id of the list item.',
          jsonSchemaExamples: ['18496'],
        }),
      ),
      month: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Month of the year in numeric format with January as 1',
          jsonSchemaExamples: ['5'],
        }),
      ),
      year: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Year in YYYY format',
          jsonSchemaExamples: ['2018'],
        }),
      ),
    }).annotate({ description: 'List of last 12 months cumulative user registrations' }),
    requestors: Schema.String.annotate({
      description: 'Count of requester organizations registered on DigiLocker.',
      jsonSchemaExamples: ['45'],
    }),
    users: Schema.String.annotate({
      description: 'Count of registered users on DigiLocker.',
      jsonSchemaExamples: ['25873490'],
    }),
    yearwise_authentic_documents: Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Count of cumulative user authentic documents in\n  the given year.',
          jsonSchemaExamples: ['10134567'],
        }),
      ),
      details: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of cumulative user authentic documents in the given year.',
              jsonSchemaExamples: ['1000548093'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique id of the list item.',
              jsonSchemaExamples: ['18350'],
            }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Year in YYYY format.',
              jsonSchemaExamples: ['2017'],
            }),
          ),
        }),
      ),
      details1: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of cumulative user authentic documents in the given year.',
              jsonSchemaExamples: ['2410543684'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique id of the list item.',
              jsonSchemaExamples: ['18354'],
            }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Year in YYYY format.',
              jsonSchemaExamples: ['2018'],
            }),
          ),
        }),
      ),
      details2: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of cumulative user authentic documents in the given year.  ',
              jsonSchemaExamples: ['3520475277'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique id of the list item.',
              jsonSchemaExamples: ['18567'],
            }),
          ),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Year in YYYY format.',
              jsonSchemaExamples: ['2019'],
            }),
          ),
        }),
      ),
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique id of the list item.',
          jsonSchemaExamples: ['18347'],
        }),
      ),
      year: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Year in YYYY format.',
          jsonSchemaExamples: ['2016'],
        }),
      ),
    }).annotate({
      description: 'List of cumulative year-wise counts of authentic documents in DigiLocker.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['id', 'month', 'year', 'count'].every((key) => key in input)))

export type GetStatisticsResponse = Schema.Schema.Type<typeof GetStatisticsResponseSchema>

export const IssuerSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export type Issuer = Schema.Schema.Type<typeof IssuerSchema>

export const IssuerResponseSchema = Schema.Struct({
  issuers: Schema.Array(
    Schema.Struct({
      categories: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      description: Schema.String,
      issuerid: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      orgid: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ).check(Schema.isMinLength(1), Schema.isUnique()),
})

export type IssuerResponse = Schema.Schema.Type<typeof IssuerResponseSchema>

export const PullDocumentSchemaSchema = Schema.Struct({
  chasis_no: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    }),
  ),
  consent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    }),
  ),
  doctype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A 5 character unique document type provided by DigiLocker.',
    }),
  ),
  orgid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
    }),
  ),
  reg_no: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    }),
  ),
})

export type PullDocumentSchema = Schema.Schema.Type<typeof PullDocumentSchemaSchema>

export const PushUriSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
    }),
  ),
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  digilockerid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
    }),
  ),
  docid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique number of the document. This id will be unique within the document type issued by the issuer.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  issuedate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The issue date of the document in DDMMYYYY format.' }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is the unique identifier of the document.' }),
  ),
  validfrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
    }),
  ),
  validto: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiry date of the document in DDMMYYYY format.' }),
  ),
})

export type PushUri = Schema.Schema.Type<typeof PushUriSchema>

export const RefreshAccessTokenSchema = Schema.Struct({
  grant_type: Schema.String.annotate({ jsonSchemaExamples: ['refresh_token'] }),
  refresh_Token: Schema.String.annotate({
    jsonSchemaExamples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
  }),
})

export type RefreshAccessToken = Schema.Schema.Type<typeof RefreshAccessTokenSchema>

export const RefreshTokenSchema = Schema.Struct({
  client_id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFG'] }),
  client_secret: Schema.String.annotate({ jsonSchemaExamples: ['a123456abcdeghijk7890'] }),
  grant_type: Schema.Literal('refresh_token'),
  refresh_token: Schema.String.annotate({
    jsonSchemaExamples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'],
  }),
})

export type RefreshToken = Schema.Schema.Type<typeof RefreshTokenSchema>

export const Response1Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'repository_service_inactive' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response1 = Schema.Schema.Type<typeof Response1Schema>

export const Response10Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'mobile_exists' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A DigiLocker account already exists with this mobile number.',
    }),
  ),
})

export type Response10 = Schema.Schema.Type<typeof Response10Schema>

export const Response11Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'auth_failure' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
    }),
  ),
})

export type Response11 = Schema.Schema.Type<typeof Response11Schema>

export const Response12Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_parameter' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
    }),
  ),
})

export type Response12 = Schema.Schema.Type<typeof Response12Schema>

export const Response13Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_configerror' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The issuer service is not available. Please contact DigiLocker support.',
    }),
  ),
})

export type Response13 = Schema.Schema.Type<typeof Response13Schema>

export const Response14Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_orgid' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The orgid parameter is missing or invalid.' }),
  ),
})

export type Response14 = Schema.Schema.Type<typeof Response14Schema>

export const Response15Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_doctype' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The doctype parameter is missing or invalid.' }),
  ),
})

export type Response15 = Schema.Schema.Type<typeof Response15Schema>

export const Response16Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'pull_response_pending' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
    }),
  ),
})

export type Response16 = Schema.Schema.Type<typeof Response16Schema>

export const Response17Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'uri_exists' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This document already exists in your Issued Documents.',
    }),
  ),
})

export type Response17 = Schema.Schema.Type<typeof Response17Schema>

export const Response18Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'aadhaar_not_linked' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
    }),
  ),
})

export type Response18 = Schema.Schema.Type<typeof Response18Schema>

export const Response2Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_unpublished' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response2 = Schema.Schema.Type<typeof Response2Schema>

export const Response3Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_unresponsive' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response3 = Schema.Schema.Type<typeof Response3Schema>

export const Response4Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_configerror' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response4 = Schema.Schema.Type<typeof Response4Schema>

export const Response5Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_resperror' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response5 = Schema.Schema.Type<typeof Response5Schema>

export const Response6Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'repository_service_exception' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type Response6 = Schema.Schema.Type<typeof Response6Schema>

export const Response7Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'parameter_missing' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'One or more of the mandatory parameters is missing' }),
  ),
})

export type Response7 = Schema.Schema.Type<typeof Response7Schema>

export const Response8Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_ts' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp parameter is invalid' }),
  ),
})

export type Response8 = Schema.Schema.Type<typeof Response8Schema>

export const Response9Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'hmac_mismatch' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'HMAC does not match' }),
  ),
})

export type Response9 = Schema.Schema.Type<typeof Response9Schema>

export const ResponseFiveSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'otp_error' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OTP could not be sent as the account may not have a valid mobile or a valid email.',
    }),
  ),
})

export type ResponseFive = Schema.Schema.Type<typeof ResponseFiveSchema>

export const ResponseFourSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'multiple_mobile_accounts' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
    }),
  ),
})

export type ResponseFour = Schema.Schema.Type<typeof ResponseFourSchema>

export const ResponseOneSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_response_type' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response_type parameter is invalid' }),
  ),
})

export type ResponseOne = Schema.Schema.Type<typeof ResponseOneSchema>

export const ResponseSevenSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'partner_service_unresponsive' }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type ResponseSeven = Schema.Schema.Type<typeof ResponseSevenSchema>

export const ResponseSixSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'unexpected_error' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal server error' }),
  ),
})

export type ResponseSix = Schema.Schema.Type<typeof ResponseSixSchema>

export const ResponseThreeSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_mobile' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dl_mobile parameter is invalid' }),
  ),
})

export type ResponseThree = Schema.Schema.Type<typeof ResponseThreeSchema>

export const ResponseTwoSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'invalid_username' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dl_username parameter is invalid' }),
  ),
})

export type ResponseTwo = Schema.Schema.Type<typeof ResponseTwoSchema>

export const SearchParametersSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  doctype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A 5 character unique document type provided by DigiLocker.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  orgid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export type SearchParameters = Schema.Schema.Type<typeof SearchParametersSchema>

export const SearchParametersResponseSchema = Schema.Array(
  Schema.Struct({
    example: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    paramname: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    valuelist: Schema.optionalKey(Schema.Unknown),
  }),
).check(Schema.isMinLength(1), Schema.isUnique())

export type SearchParametersResponse = Schema.Schema.Type<typeof SearchParametersResponseSchema>

export const VerifyAccountSchema = Schema.Struct({
  clientid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  ts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
})

export type VerifyAccount = Schema.Schema.Type<typeof VerifyAccountSchema>

export const VerifyAccountResponseSchema = Schema.Struct({
  digilockerid: Schema.String.annotate({
    description: 'A unique 36 character DigiLocker Id of the user account.',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
  }),
  registered: Schema.String.annotate({
    description:
      'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
    jsonSchemaExamples: ['true'],
  }),
})

export type VerifyAccountResponse = Schema.Schema.Type<typeof VerifyAccountResponseSchema>

export const XMLFormatSchemaSchema = Schema.Struct({
  CertificateData: Schema.Array(Schema.Struct({})),
  Signature: Schema.Struct({
    KeyInfo: Schema.Struct({ X509Data: Schema.optionalKey(Schema.Unknown) }),
    SignatureValue: Schema.optionalKey(Schema.Unknown),
    SignedInfo: Schema.optionalKey(Schema.Unknown),
  }),
})

export type XMLFormatSchema = Schema.Schema.Type<typeof XMLFormatSchemaSchema>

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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
        }),
      ),
      clientid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide the client id that was created during the application registration process on Partners Portal.',
        }),
      ),
      digilockerid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
          }),
      ),
      docid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique number of the document. This id will be unique within the document type issued by the issuer.',
        }),
      ),
      hmac: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        }),
      ),
      issuedate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The issue date of the document in DDMMYYYY format.',
        }),
      ),
      ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        }),
      ),
      uri: Schema.optionalKey(
        Schema.String.annotate({ description: 'This is the unique identifier of the document.' }),
      ),
      validfrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
          }),
      ),
      validto: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The expiry date of the document in DDMMYYYY format.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAccount2VerifyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide the client id that was created during the application registration process on Partners Portal.',
        }),
      ),
      hmac: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        }),
      ),
      mobile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
          }),
      ),
      ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        }),
      ),
      uid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerifyAccountResponseSchema),
})

export const getOauth21AuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      response_type: Schema.String,
      redirect_uri: Schema.String,
      state: Schema.String,
      Code_challenge: Schema.optionalKey(
        Schema.Struct({
          parameter: Schema.optionalKey(Schema.Literals(['Base64URL', 'SHA256'])),
        }).annotate({
          jsonSchemaExamples: ['base64_url_encode_without_padding(sha256(code_verifier))'],
        }),
      ),
      Code_challenge_method: Schema.optionalKey(
        Schema.Struct({ parameter: Schema.optionalKey(Schema.Literal('S256')) }),
      ),
      dl_flow: Schema.optionalKey(Schema.String),
      Verified_mobile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.Struct({
          access_token: Schema.String,
          expires_in: Schema.Number.check(Schema.isInt()),
          scope: Schema.String,
          token_type: Schema.String,
        }),
      ),
    }),
  ),
})

export const postOauth21CodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema),
  response: Schema.toStandardSchemaV1(DeviceAuthorizationCodeResponseSchema),
})

export const postOauth21FileUploadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(Schema.String),
      hmac: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileUploadResponseSchema),
})

export const getOauth21FileUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })),
})

export const getOauth21FilesIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      directory: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      items: Schema.Array(
        Schema.Struct({
          date: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          description: Schema.String,
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [189079894] }),
          issuer: Schema.String,
          mime: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          parent: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          size: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          uri: Schema.String,
        }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    }),
  ),
})

export const getOauth21FilesIssuedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.Struct({
          date: Schema.String.annotate({
            description:
              'This contains the date on which the certificate was last modified in DigiLocker.',
            jsonSchemaExamples: ['2015-05-12T15:50:38Z'],
          }),
          description: Schema.String.annotate({
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
            jsonSchemaExamples: ['Class XII Marksheet'],
          }),
          doctype: Schema.String.annotate({
            description: 'A 5 character unique document type provided by DigiLocker.',
            jsonSchemaExamples: ['HSCER'],
          }),
          issuer: Schema.String.annotate({
            description: 'The name of the issuer.',
            jsonSchemaExamples: ['CBSE'],
          }),
          issuerid: Schema.String.annotate({
            description: 'Unique DigiLocker issuer id as mentioned in the URI.',
            jsonSchemaExamples: ['in.gov.cbse'],
          }),
          mime: Schema.String.annotate({
            description:
              'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
            jsonSchemaExamples: ['application/pdf'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the certificate.',
            jsonSchemaExamples: ['Class XII Marksheet'],
          }),
          parent: Schema.String.annotate({
            description: 'This will be blank.',
            jsonSchemaExamples: [' '],
          }),
          size: Schema.String.annotate({
            description: 'This will be blank.',
            jsonSchemaExamples: [' '],
          }),
          type: Schema.String.annotate({
            description: 'String file.',
            jsonSchemaExamples: ['file'],
          }),
          uri: Schema.String.annotate({
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
            jsonSchemaExamples: ['in.gov.cbse-HSCER-201412345678'],
          }),
        }),
      ),
    }),
  ),
})

export const getOauth21FilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.Struct({
          date: Schema.String.annotate({
            description: 'This contains the date of file upload in case of self uploaded documents',
            jsonSchemaExamples: ['2015-05-12T15:50:38Z'],
          }),
          description: Schema.String.annotate({
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
            jsonSchemaExamples: [''],
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The id if this item is a folder.',
            jsonSchemaExamples: ['5678'],
          }),
          issuer: Schema.String.annotate({
            description:
              'The name of the issuer. This is blank in case of uploaded documents and folders.',
            jsonSchemaExamples: [''],
          }),
          mime: Schema.String.annotate({
            description:
              'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
            jsonSchemaExamples: [''],
          }),
          name: Schema.String.annotate({
            description: 'The name of the file or folder.',
            jsonSchemaExamples: ['My Documents'],
          }),
          parent: Schema.String.annotate({
            description: 'The id of the parent folder.',
            jsonSchemaExamples: ['1234'],
          }),
          size: Schema.String.annotate({
            description: 'Size of file or folder.',
            jsonSchemaExamples: ['366481'],
          }),
          type: Schema.String.annotate({
            description: 'String dir for folder and string file for file.',
            jsonSchemaExamples: ['dir'],
          }),
          uri: Schema.String.annotate({
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
            jsonSchemaExamples: [''],
          }),
        }),
      ),
    }),
  ),
})

export const postOauth21PullDoctypeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(DocTypeSchema),
  response: Schema.toStandardSchemaV1(DocTypeResponseSchema),
})

export const postOauth21PullIssuersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(IssuerSchema),
  response: Schema.toStandardSchemaV1(IssuerResponseSchema),
})

export const postOauth21PullParametersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(SearchParametersSchema),
  response: Schema.toStandardSchemaV1(SearchParametersResponseSchema),
})

export const postOauth21PullPulldocumentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(PullDocumentSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ details: Schema.optionalKey(Schema.Struct({ uri: Schema.String })) }),
  ),
})

export const postOauth21RevokeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'The token that needs to be revoked.' }),
      token_type_hint: Schema.optionalKey(
        Schema.Literals(['refresh_token', 'access_token']).annotate({
          description:
            'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        }),
      ),
    }),
  ),
})

export const postOauth21TokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'Get access token using authorization code': Schema.optionalKey(AccessTokenSchema),
      'Get access token using device code and OTP': Schema.optionalKey(DeviceAccessTokenSchema),
      'Get access token using refresh token': Schema.optionalKey(RefreshTokenSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessResponseSchema),
})

export const getOauth21UserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            digilockerid: Schema.String.annotate({
              description: 'A unique 36 character DigiLocker Id of the user account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
            }),
            dob: Schema.String.annotate({
              description:
                'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
              jsonSchemaExamples: ['31121970'],
            }),
            eaadhar: Schema.optionalKey(
              Schema.Literals(['Y', 'N']).annotate({
                description:
                  'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
              }),
            ),
            gender: Schema.Literals(['M', 'F', 'T']).annotate({
              description:
                'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
            }),
            name: Schema.String.annotate({
              description: 'The name of the user as registered with DigiLocker.',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['eaadhaar'].every((key) => key in input))),
      ),
    }),
  ),
})

export const getOauth21XmlUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })),
})

export const getOauth22FilesIssuedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          date: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          doctype: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          issuer: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          issuerid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mime: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          parent: Schema.String,
          size: Schema.String,
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          uri: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
      resource: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const getOauth22XmlEaadhaarHandler = defineHandler({})

export const postSignup1DemoauthverifyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide the client id that was created during the application registration process on Partners Portal.',
        }),
      ),
      hmac: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        }),
      ),
      mobile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
          }),
      ),
      otp: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'The OTP provided by the user.' }),
      ),
      ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DemoAuthVerifyResponseSchema),
})

export const postSignup2DemoauthHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide the client id that was created during the application registration process on Partners Portal.',
        }),
      ),
      consent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
        }),
      ),
      demoauth: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
        }),
      ),
      dob: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
          }),
      ),
      gender: Schema.optionalKey(
        Schema.Literals(['M', 'F', 'T']).annotate({
          description:
            'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
        }),
      ),
      hmac: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        }),
      ),
      mobile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
          }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is name of the user as mentioned in Aadhaar.',
        }),
      ),
      ts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        }),
      ),
      uid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
          }),
      ),
      verification: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DemoAuthResponseSchema),
})

export const postStatistics1CountsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(GetStatisticsSchema),
  response: Schema.toStandardSchemaV1(GetStatisticsResponseSchema),
})
