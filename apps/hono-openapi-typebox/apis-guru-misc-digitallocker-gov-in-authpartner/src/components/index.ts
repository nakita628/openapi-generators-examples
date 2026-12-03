import { Type, type Static } from 'typebox'

export const AccessResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The access token that can be used to call the DigiLocker APIs.',
      examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
    }),
    digilocker_id: Type.String({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      examples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
    dob: Type.Integer({
      description:
        'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
      examples: ['31121970'],
    }),
    eaadhar: Type.Union([Type.Literal('Y'), Type.Literal('N')], {
      description:
        'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
    }),
    expires_in: Type.Integer({
      description: 'The duration in seconds for which the access token is valid',
      examples: [3600],
    }),
    gender: Type.Union([Type.Literal('M'), Type.Literal('F'), Type.Literal('T')], {
      description:
        'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
    }),
    name: Type.String({
      description: 'The name of the user as registered with DigiLocker.',
      examples: ['Sunil Kumar'],
    }),
    reference_key: Type.String({
      description: 'A unique reference of the user account.',
      examples: ['1c66bec26364cd6fefaabc6cae91840a'],
    }),
    refresh_token: Type.String({
      description:
        'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
      examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
    }),
    scope: Type.String({ description: 'Scope of the token.' }),
    token_type: Type.String({
      description: 'The type of token which will always be Bearer.',
      examples: ['Bearer'],
    }),
  },
  { ref: 'AccessResponse' },
)

export type AccessResponse = Static<typeof AccessResponseSchema>

export const AccessTokenSchema = Type.Object(
  {
    client_id: Type.String({ examples: ['ABCDEFG'] }),
    client_secret: Type.String({ examples: ['a123456abcdeghijk7890'] }),
    code: Type.Optional(Type.String({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] })),
    code_verifier: Type.Optional(Type.String({ examples: ['a123456abca'] })),
    grant_type: Type.Literal('authorization_code'),
    redirect_uri: Type.Optional(
      Type.String({ examples: ['https://ndh.digitallocker.gov.in/oauth2-redirect.html'] }),
    ),
  },
  { ref: 'AccessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AuthTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The access token that can be used to call the\n    DigiLocker APIs.',
      examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
    }),
    expires_in: Type.Integer({
      description: 'The duration in seconds for which the access token is\n            valid.',
      examples: [3600],
    }),
    refresh_token: Type.String({
      description:
        'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
      examples: ['ad6f4004cc3e53f56bda391fe485fc4d32928061'],
    }),
    scope: Type.String({ description: 'Scope of the token.' }),
    token_type: Type.String({
      description: 'The type of token which will always be Bearer.',
      examples: ['Bearer'],
    }),
  },
  { ref: 'AuthTokenResponse' },
)

export type AuthTokenResponse = Static<typeof AuthTokenResponseSchema>

export const DemoAuthSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    consent: Type.Optional(
      Type.String({
        description:
          'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      }),
    ),
    demoauth: Type.Optional(
      Type.String({
        description:
          'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
      }),
    ),
    dob: Type.Optional(
      Type.Integer({
        description:
          'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
      }),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('M'), Type.Literal('F'), Type.Literal('T')], {
        description:
          'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    mobile: Type.Optional(
      Type.Integer({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'This is name of the user as mentioned in Aadhaar.' }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
    uid: Type.Optional(
      Type.Integer({
        description:
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
    verification: Type.Optional(
      Type.String({
        description:
          'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
      }),
    ),
  },
  { ref: 'DemoAuth' },
)

export type DemoAuth = Static<typeof DemoAuthSchema>

export const DemoAuthResponseSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({
        access_token: Type.String({
          description: 'The access token that can be used to call the DigiLocker APIs.',
          examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
        }),
        expires_in: Type.String({
          description: 'The duration in seconds for which the access token is valid.',
          examples: [3600],
        }),
        mobile: Type.Integer({
          description:
            'The masked mobile number of the user on which the OTP has been sent.           ',
          examples: ['******3712'],
        }),
        refresh_token: Type.String({
          description:
            'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
          examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
        }),
        scope: Type.String({ description: 'Scope of the token', examples: [''] }),
        token_type: Type.String({
          description: 'The type of token which will always be Bearer.',
          examples: ['Bearer'],
        }),
      }),
    ),
  },
  { ref: 'DemoAuthResponse' },
)

export type DemoAuthResponse = Static<typeof DemoAuthResponseSchema>

export const DemoAuthVerifySchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    mobile: Type.Optional(
      Type.Integer({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
    otp: Type.Optional(Type.Integer({ description: 'The OTP provided by the user.' })),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  },
  { ref: 'DemoAuthVerify' },
)

export type DemoAuthVerify = Static<typeof DemoAuthVerifySchema>

export const DemoAuthVerifyResponseSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({
        access_token: Type.String({
          description: 'The access token that can be used to call the DigiLocker APIs.',
          examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
        }),
        expires_in: Type.String({
          description: 'The duration in seconds for which the access token is valid.',
          examples: [3600],
        }),
        refresh_token: Type.String({
          description:
            'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
          examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
        }),
        scope: Type.String({ description: 'Scope of the token', examples: [''] }),
        token_type: Type.String({
          description: 'The type of token which will always be Bearer.',
          examples: ['Bearer'],
        }),
      }),
    ),
  },
  { ref: 'DemoAuthVerifyResponse' },
)

export type DemoAuthVerifyResponse = Static<typeof DemoAuthVerifyResponseSchema>

export const DeviceAccessTokenSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    device_code: Type.Optional(
      Type.String({
        description:
          'The device verification code. The device_code field from Get Device Code Response.',
      }),
    ),
    dl_otp: Type.Optional(Type.String({ description: 'The OTP collected from the user' })),
    grant_type: Type.Optional(
      Type.String({
        description:
          'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
        examples: ['urn:ietf:params:oauth:grant-type:device_code'],
      }),
    ),
  },
  { ref: 'DeviceAccessToken' },
)

export type DeviceAccessToken = Static<typeof DeviceAccessTokenSchema>

export const DeviceAuthorizationCodeSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    dl_mobile: Type.Optional(
      Type.Integer({
        description:
          'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
      }),
    ),
    dl_username: Type.Optional(
      Type.String({
        description:
          'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
      }),
    ),
    response_type: Type.Optional(
      Type.String({
        description: 'The parameter must be set to device_code.',
        examples: ['device_code'],
      }),
    ),
  },
  { ref: 'DeviceAuthorizationCode' },
)

export type DeviceAuthorizationCode = Static<typeof DeviceAuthorizationCodeSchema>

export const DeviceAuthorizationCodeResponseSchema = Type.Object(
  {
    device_code: Type.String({
      description: 'The device verification code.',
      examples: ['74tq5miHKB'],
    }),
    dl_masked_email: Type.String({
      description: 'The masked email on which the OTP is sent.',
      examples: ['xxxxxx@gmail.com'],
    }),
    dl_masked_mobile: Type.Integer({
      description: 'The masked mobile number on which the OTP is sent.',
      examples: ['XXXXXX1234'],
    }),
    expires_in: Type.Integer({
      description: 'The duration in seconds for which the code is valid.',
      examples: [600],
    }),
  },
  { ref: 'DeviceAuthorizationCodeResponse' },
)

export type DeviceAuthorizationCodeResponse = Static<typeof DeviceAuthorizationCodeResponseSchema>

export const DocTypeSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    orgid: Type.Optional(
      Type.String({
        description:
          'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
      }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  },
  { ref: 'DocType' },
)

export type DocType = Static<typeof DocTypeSchema>

export const DocTypeResponseSchema = Type.Object(
  {
    documents: Type.Array(
      Type.Object({
        description: Type.String({ minLength: 1 }),
        doctype: Type.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { ref: 'DocTypeResponse' },
)

export type DocTypeResponse = Static<typeof DocTypeResponseSchema>

export const EaadharXamlSchemaSchema = Type.Object(
  {
    KycRes: Type.Object({
      Rar: Type.String({ minLength: 1 }),
      Signature: Type.Object({
        KeyInfo: Type.Object({
          X509Data: Type.Object({
            X509Certificate: Type.String({ minLength: 1 }),
            X509SubjectName: Type.String({ minLength: 1 }),
          }),
        }),
        SignatureValue: Type.String({ minLength: 1 }),
        SignedInfo: Type.Object({
          CanonicalizationMethod: Type.Object({ Algorithm: Type.String({ minLength: 1 }) }),
          Reference: Type.Object({
            DigestMethod: Type.Object({ Algorithm: Type.String({ minLength: 1 }) }),
            DigestValue: Type.String({ minLength: 1 }),
            Transforms: Type.Object({
              Transform: Type.Object({ Algorithm: Type.String({ minLength: 1 }) }),
            }),
            URI: Type.String(),
          }),
          SignatureMethod: Type.Object({ Algorithm: Type.String({ minLength: 1 }) }),
        }),
        xmlns: Type.String({ minLength: 1 }),
      }),
      UidData: Type.Object({
        LData: Type.Object({
          co: Type.String({ minLength: 1 }),
          country: Type.String({ minLength: 1 }),
          dist: Type.String({ minLength: 1 }),
          lang: Type.String({ minLength: 1 }),
          lm: Type.String({ minLength: 1 }),
          loc: Type.String({ minLength: 1 }),
          name: Type.String({ minLength: 1 }),
          pc: Type.String({ minLength: 1 }),
          state: Type.String({ minLength: 1 }),
          vtc: Type.String({ minLength: 1 }),
        }),
        Pht: Type.String({ minLength: 1 }),
        Poa: Type.Object({
          co: Type.String({ minLength: 1 }),
          country: Type.String({ minLength: 1 }),
          dist: Type.String({ minLength: 1 }),
          lm: Type.String({ minLength: 1 }),
          loc: Type.String({ minLength: 1 }),
          pc: Type.String({ minLength: 1 }),
          state: Type.String({ minLength: 1 }),
          vtc: Type.String({ minLength: 1 }),
        }),
        Poi: Type.Object({
          dob: Type.String({ minLength: 1 }),
          gender: Type.String({ minLength: 1 }),
          name: Type.String({ minLength: 1 }),
        }),
        Prn: Type.Object({
          text: Type.String({ minLength: 1 }),
          type: Type.String({ minLength: 1 }),
        }),
        tkn: Type.String({ minLength: 1 }),
        uid: Type.String({ minLength: 1 }),
      }),
      code: Type.String({ minLength: 1 }),
      ret: Type.String({ minLength: 1 }),
      ts: Type.String({ minLength: 1 }),
      ttl: Type.String({ minLength: 1 }),
      txn: Type.String({ minLength: 1 }),
    }),
  },
  { ref: 'EaadharXamlSchema' },
)

export type EaadharXamlSchema = Static<typeof EaadharXamlSchemaSchema>

export const FileUploadSchema = Type.Object(
  {
    'Content-Type': Type.Optional(
      Type.String({
        description:
          'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
      }),
    ),
  },
  { ref: 'FileUpload' },
)

export type FileUpload = Static<typeof FileUploadSchema>

export const FileUploadResponseSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({
        Path: Type.String({
          description: 'The destination path of the file in DigiLocker including filename.',
        }),
        size: Type.String({ description: 'Size of file.' }),
      }),
    ),
  },
  { ref: 'FileUploadResponse' },
)

export type FileUploadResponse = Static<typeof FileUploadResponseSchema>

export const GetStatisticsSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  },
  { ref: 'GetStatistics' },
)

export type GetStatistics = Static<typeof GetStatisticsSchema>

export const GetStatisticsResponseSchema = Type.Object(
  {
    authentic_documents: Type.String({
      description: 'Count of authentic documents available through DigiLocker.',
      examples: ['3520475277'],
    }),
    count_as_on: Type.String({
      description: 'The date on which this statistics is generated.',
      examples: ['31072019'],
    }),
    issuers: Type.String({
      description: 'Count of issuer organizations registered on DigiLocker.',
      examples: ['134'],
    }),
    monthwise_registations: Type.Object(
      {
        count: Type.Optional(
          Type.Integer({
            description: 'Count of cumulative user registrations in the given month.',
            examples: ['124794'],
          }),
        ),
        details2: Type.Optional(
          Type.Object({
            count: Type.Optional(
              Type.Integer({
                description: 'Count of cumulative user registrations in the given month.',
                examples: ['124794'],
              }),
            ),
            id: Type.Optional(
              Type.Integer({ description: 'Unique id of the list item.', examples: ['18496'] }),
            ),
            month: Type.Optional(
              Type.Integer({
                description: 'Month of the year in numeric format with January as 1',
                examples: ['5'],
              }),
            ),
            year: Type.Optional(
              Type.Integer({ description: 'Year in YYYY format', examples: ['2018'] }),
            ),
          }),
        ),
        id: Type.Optional(
          Type.Integer({ description: 'Unique id of the list item.', examples: ['18496'] }),
        ),
        month: Type.Optional(
          Type.Integer({
            description: 'Month of the year in numeric format with January as 1',
            examples: ['5'],
          }),
        ),
        year: Type.Optional(
          Type.Integer({ description: 'Year in YYYY format', examples: ['2018'] }),
        ),
      },
      { description: 'List of last 12 months cumulative user registrations' },
    ),
    requestors: Type.String({
      description: 'Count of requester organizations registered on DigiLocker.',
      examples: ['45'],
    }),
    users: Type.String({
      description: 'Count of registered users on DigiLocker.',
      examples: ['25873490'],
    }),
    yearwise_authentic_documents: Type.Object(
      {
        count: Type.Optional(
          Type.Integer({
            description: 'Count of cumulative user authentic documents in\n  the given year.',
            examples: ['10134567'],
          }),
        ),
        details: Type.Optional(
          Type.Object({
            count: Type.Optional(
              Type.Integer({
                description: 'Count of cumulative user authentic documents in the given year.',
                examples: ['1000548093'],
              }),
            ),
            id: Type.Optional(
              Type.Integer({ description: 'Unique id of the list item.', examples: ['18350'] }),
            ),
            year: Type.Optional(
              Type.Integer({ description: 'Year in YYYY format.', examples: ['2017'] }),
            ),
          }),
        ),
        details1: Type.Optional(
          Type.Object({
            count: Type.Optional(
              Type.Integer({
                description: 'Count of cumulative user authentic documents in the given year.',
                examples: ['2410543684'],
              }),
            ),
            id: Type.Optional(
              Type.Integer({ description: 'Unique id of the list item.', examples: ['18354'] }),
            ),
            year: Type.Optional(
              Type.Integer({ description: 'Year in YYYY format.', examples: ['2018'] }),
            ),
          }),
        ),
        details2: Type.Optional(
          Type.Object({
            count: Type.Optional(
              Type.Integer({
                description: 'Count of cumulative user authentic documents in the given year.  ',
                examples: ['3520475277'],
              }),
            ),
            id: Type.Optional(
              Type.Integer({ description: 'Unique id of the list item.', examples: ['18567'] }),
            ),
            year: Type.Optional(
              Type.Integer({ description: 'Year in YYYY format.', examples: ['2019'] }),
            ),
          }),
        ),
        id: Type.Optional(
          Type.Integer({ description: 'Unique id of the list item.', examples: ['18347'] }),
        ),
        year: Type.Optional(
          Type.Integer({ description: 'Year in YYYY format.', examples: ['2016'] }),
        ),
      },
      { description: 'List of cumulative year-wise counts of authentic documents in DigiLocker.' },
    ),
    id: Type.Unknown(),
    month: Type.Unknown(),
    year: Type.Unknown(),
    count: Type.Unknown(),
  },
  { ref: 'GetStatisticsResponse' },
)

export type GetStatisticsResponse = Static<typeof GetStatisticsResponseSchema>

export const IssuerSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  },
  { ref: 'Issuer' },
)

export type Issuer = Static<typeof IssuerSchema>

export const IssuerResponseSchema = Type.Object(
  {
    issuers: Type.Array(
      Type.Object({
        categories: Type.String({ minLength: 1 }),
        description: Type.String(),
        issuerid: Type.String({ minLength: 1 }),
        name: Type.String({ minLength: 1 }),
        orgid: Type.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
  },
  { ref: 'IssuerResponse' },
)

export type IssuerResponse = Static<typeof IssuerResponseSchema>

export const PullDocumentSchemaSchema = Type.Object(
  {
    chasis_no: Type.Optional(
      Type.String({
        description:
          'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
      }),
    ),
    consent: Type.Optional(
      Type.String({
        description:
          'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      }),
    ),
    doctype: Type.Optional(
      Type.String({ description: 'A 5 character unique document type provided by DigiLocker.' }),
    ),
    orgid: Type.Optional(
      Type.String({
        description:
          'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
      }),
    ),
    reg_no: Type.Optional(
      Type.String({
        description:
          'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
      }),
    ),
  },
  { ref: 'PullDocumentSchema' },
)

export type PullDocumentSchema = Static<typeof PullDocumentSchemaSchema>

export const PushUriSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
      }),
    ),
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    digilockerid: Type.Optional(
      Type.Integer({
        description:
          'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
      }),
    ),
    docid: Type.Optional(
      Type.String({
        description:
          'A unique number of the document. This id will be unique within the document type issued by the issuer.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    issuedate: Type.Optional(
      Type.String({ description: 'The issue date of the document in DDMMYYYY format.' }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'This is the unique identifier of the document.' }),
    ),
    validfrom: Type.Optional(
      Type.Integer({
        description:
          'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
      }),
    ),
    validto: Type.Optional(
      Type.String({ description: 'The expiry date of the document in DDMMYYYY format.' }),
    ),
  },
  { ref: 'PushUri' },
)

export type PushUri = Static<typeof PushUriSchema>

export const RefreshAccessTokenSchema = Type.Object(
  {
    grant_type: Type.String({ examples: ['refresh_token'] }),
    refresh_Token: Type.String({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
  },
  { ref: 'RefreshAccessToken' },
)

export type RefreshAccessToken = Static<typeof RefreshAccessTokenSchema>

export const RefreshTokenSchema = Type.Object(
  {
    client_id: Type.String({ examples: ['ABCDEFG'] }),
    client_secret: Type.String({ examples: ['a123456abcdeghijk7890'] }),
    grant_type: Type.Literal('refresh_token'),
    refresh_token: Type.String({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] }),
  },
  { ref: 'RefreshToken' },
)

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const Response1Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_inactive' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response1' },
)

export type Response1 = Static<typeof Response1Schema>

export const Response10Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'mobile_exists' })),
    error_description: Type.Optional(
      Type.String({ description: 'A DigiLocker account already exists with this mobile number.' }),
    ),
  },
  { ref: 'Response10' },
)

export type Response10 = Static<typeof Response10Schema>

export const Response11Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'auth_failure' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
      }),
    ),
  },
  { ref: 'Response11' },
)

export type Response11 = Static<typeof Response11Schema>

export const Response12Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_parameter' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
      }),
    ),
  },
  { ref: 'Response12' },
)

export type Response12 = Static<typeof Response12Schema>

export const Response13Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_configerror' })),
    error_description: Type.Optional(
      Type.String({
        description: 'The issuer service is not available. Please contact DigiLocker support.',
      }),
    ),
  },
  { ref: 'Response13' },
)

export type Response13 = Static<typeof Response13Schema>

export const Response14Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_orgid' })),
    error_description: Type.Optional(
      Type.String({ description: 'The orgid parameter is missing or invalid.' }),
    ),
  },
  { ref: 'Response14' },
)

export type Response14 = Static<typeof Response14Schema>

export const Response15Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_doctype' })),
    error_description: Type.Optional(
      Type.String({ description: 'The doctype parameter is missing or invalid.' }),
    ),
  },
  { ref: 'Response15' },
)

export type Response15 = Static<typeof Response15Schema>

export const Response16Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'pull_response_pending' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
      }),
    ),
  },
  { ref: 'Response16' },
)

export type Response16 = Static<typeof Response16Schema>

export const Response17Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'uri_exists' })),
    error_description: Type.Optional(
      Type.String({ description: 'This document already exists in your Issued Documents.' }),
    ),
  },
  { ref: 'Response17' },
)

export type Response17 = Static<typeof Response17Schema>

export const Response18Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'aadhaar_not_linked' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
      }),
    ),
  },
  { ref: 'Response18' },
)

export type Response18 = Static<typeof Response18Schema>

export const Response2Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_unpublished' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response2' },
)

export type Response2 = Static<typeof Response2Schema>

export const Response3Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_unresponsive' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response3' },
)

export type Response3 = Static<typeof Response3Schema>

export const Response4Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_configerror' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response4' },
)

export type Response4 = Static<typeof Response4Schema>

export const Response5Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_resperror' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response5' },
)

export type Response5 = Static<typeof Response5Schema>

export const Response6Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'repository_service_exception' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'Response6' },
)

export type Response6 = Static<typeof Response6Schema>

export const Response7Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'parameter_missing' })),
    error_description: Type.Optional(
      Type.String({ description: 'One or more of the mandatory parameters is missing' }),
    ),
  },
  { ref: 'Response7' },
)

export type Response7 = Static<typeof Response7Schema>

export const Response8Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_ts' })),
    error_description: Type.Optional(
      Type.String({ description: 'Timestamp parameter is invalid' }),
    ),
  },
  { ref: 'Response8' },
)

export type Response8 = Static<typeof Response8Schema>

export const Response9Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'hmac_mismatch' })),
    error_description: Type.Optional(Type.String({ description: 'HMAC does not match' })),
  },
  { ref: 'Response9' },
)

export type Response9 = Static<typeof Response9Schema>

export const ResponseFiveSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'otp_error' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'OTP could not be sent as the account may not have a valid mobile or a valid email.',
      }),
    ),
  },
  { ref: 'ResponseFive' },
)

export type ResponseFive = Static<typeof ResponseFiveSchema>

export const ResponseFourSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'multiple_mobile_accounts' })),
    error_description: Type.Optional(
      Type.String({
        description:
          'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
      }),
    ),
  },
  { ref: 'ResponseFour' },
)

export type ResponseFour = Static<typeof ResponseFourSchema>

export const ResponseOneSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_response_type' })),
    error_description: Type.Optional(
      Type.String({ description: 'The response_type parameter is invalid' }),
    ),
  },
  { ref: 'ResponseOne' },
)

export type ResponseOne = Static<typeof ResponseOneSchema>

export const ResponseSevenSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'partner_service_unresponsive' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'ResponseSeven' },
)

export type ResponseSeven = Static<typeof ResponseSevenSchema>

export const ResponseSixSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'unexpected_error' })),
    error_description: Type.Optional(Type.String({ description: 'Internal server error' })),
  },
  { ref: 'ResponseSix' },
)

export type ResponseSix = Static<typeof ResponseSixSchema>

export const ResponseThreeSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_mobile' })),
    error_description: Type.Optional(
      Type.String({ description: 'The dl_mobile parameter is invalid' }),
    ),
  },
  { ref: 'ResponseThree' },
)

export type ResponseThree = Static<typeof ResponseThreeSchema>

export const ResponseTwoSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'invalid_username' })),
    error_description: Type.Optional(
      Type.String({ description: 'The dl_username parameter is invalid' }),
    ),
  },
  { ref: 'ResponseTwo' },
)

export type ResponseTwo = Static<typeof ResponseTwoSchema>

export const SearchParametersSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    doctype: Type.Optional(
      Type.String({ description: 'A 5 character unique document type provided by DigiLocker.' }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    orgid: Type.Optional(
      Type.String({
        description:
          'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
      }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
  },
  { ref: 'SearchParameters' },
)

export type SearchParameters = Static<typeof SearchParametersSchema>

export const SearchParametersResponseSchema = Type.Array(
  Type.Object({
    example: Type.String({ minLength: 1 }),
    label: Type.String({ minLength: 1 }),
    paramname: Type.String({ minLength: 1 }),
    valuelist: Type.Optional(Type.Any()),
  }),
  { ref: 'SearchParametersResponse', minItems: 1, uniqueItems: true },
)

export type SearchParametersResponse = Static<typeof SearchParametersResponseSchema>

export const VerifyAccountSchema = Type.Object(
  {
    clientid: Type.Optional(
      Type.String({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      }),
    ),
    hmac: Type.Optional(
      Type.String({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      }),
    ),
    mobile: Type.Optional(
      Type.Integer({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
    ts: Type.Optional(
      Type.String({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      }),
    ),
    uid: Type.Optional(
      Type.Integer({
        description:
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      }),
    ),
  },
  { ref: 'VerifyAccount' },
)

export type VerifyAccount = Static<typeof VerifyAccountSchema>

export const VerifyAccountResponseSchema = Type.Object(
  {
    digilockerid: Type.String({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      examples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
    registered: Type.String({
      description:
        'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
      examples: ['true'],
    }),
  },
  { ref: 'VerifyAccountResponse' },
)

export type VerifyAccountResponse = Static<typeof VerifyAccountResponseSchema>

export const XMLFormatSchemaSchema = Type.Object(
  {
    CertificateData: Type.Array(Type.Object({})),
    Signature: Type.Object({
      KeyInfo: Type.Object({ X509Data: Type.Optional(Type.Any()) }),
      SignatureValue: Type.Optional(Type.Any()),
      SignedInfo: Type.Optional(Type.Any()),
    }),
  },
  { ref: 'XMLFormatSchema' },
)

export type XMLFormatSchema = Static<typeof XMLFormatSchemaSchema>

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
