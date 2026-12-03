import { t } from 'elysia'

export const AccessResponseSchema = t.Object({
  access_token: t.String({
    example: 'bc125c212a4b03a9a188a858be5a163f379e878a',
    description: 'The access token that can be used to call the DigiLocker APIs.',
  }),
  digilocker_id: t.String({
    example: '123e4567-e89b-12d3-a456-426655440000',
    description: 'A unique 36 character DigiLocker Id of the user account.',
  }),
  dob: t.Integer({
    format: 'dd-mm-yyy',
    maximum: 9007199254740991,
    example: '31121970',
    description:
      'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
  }),
  eaadhar: t.UnionEnum(['Y', 'N'], {
    description:
      'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
    default: undefined,
  }),
  expires_in: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3600,
    description: 'The duration in seconds for which the access token is valid',
  }),
  gender: t.UnionEnum(['M', 'F', 'T'], {
    description:
      'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
    default: undefined,
  }),
  name: t.String({
    example: 'Sunil Kumar',
    description: 'The name of the user as registered with DigiLocker.',
  }),
  reference_key: t.String({
    example: '1c66bec26364cd6fefaabc6cae91840a',
    description: 'A unique reference of the user account.',
  }),
  refresh_token: t.String({
    example: 'a47ab18c593703e4f83a274694db7422a8cfcb8f',
    description:
      'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
  }),
  scope: t.String({ description: 'Scope of the token.' }),
  token_type: t.String({
    example: 'Bearer',
    description: 'The type of token which will always be Bearer.',
  }),
})

export const AccessTokenSchema = t.Object({
  client_id: t.String({ example: 'ABCDEFG' }),
  client_secret: t.String({ example: 'a123456abcdeghijk7890' }),
  code: t.Optional(t.String({ example: 'ca82123a5476aa2f5e4638957c0ecc55c6ec07c1' })),
  code_verifier: t.Optional(t.String({ example: 'a123456abca' })),
  grant_type: t.Literal('authorization_code'),
  redirect_uri: t.Optional(
    t.String({ example: 'https://ndh.digitallocker.gov.in/oauth2-redirect.html' }),
  ),
})

export const AuthTokenResponseSchema = t.Object({
  access_token: t.String({
    example: 'bc125c212a4b03a9a188a858be5a163f379e878a',
    description: 'The access token that can be used to call the\n    DigiLocker APIs.',
  }),
  expires_in: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3600,
    description: 'The duration in seconds for which the access token is\n            valid.',
  }),
  refresh_token: t.String({
    example: 'ad6f4004cc3e53f56bda391fe485fc4d32928061',
    description:
      'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
  }),
  scope: t.String({ description: 'Scope of the token.' }),
  token_type: t.String({
    example: 'Bearer',
    description: 'The type of token which will always be Bearer.',
  }),
})

export const DemoAuthSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  consent: t.Optional(
    t.String({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    }),
  ),
  demoauth: t.Optional(
    t.String({
      description:
        'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
    }),
  ),
  dob: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
    }),
  ),
  gender: t.Optional(
    t.UnionEnum(['M', 'F', 'T'], {
      description:
        'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
      default: undefined,
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  name: t.Optional(t.String({ description: 'This is name of the user as mentioned in Aadhaar.' })),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  verification: t.Optional(
    t.String({
      description:
        'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
    }),
  ),
})

export const DemoAuthResponseSchema = t.Object({
  details: t.Optional(
    t.Object({
      access_token: t.String({
        example: 'bc125c212a4b03a9a188a858be5a163f379e878a',
        description: 'The access token that can be used to call the DigiLocker APIs.',
      }),
      expires_in: t.String({
        example: 3600,
        description: 'The duration in seconds for which the access token is valid.',
      }),
      mobile: t.Integer({
        maximum: 9007199254740991,
        example: '******3712',
        description:
          'The masked mobile number of the user on which the OTP has been sent.           ',
      }),
      refresh_token: t.String({
        example: 'a47ab18c593703e4f83a274694db7422a8cfcb8f',
        description:
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
      }),
      scope: t.String({ example: '', description: 'Scope of the token' }),
      token_type: t.String({
        example: 'Bearer',
        description: 'The type of token which will always be Bearer.',
      }),
    }),
  ),
})

export const DemoAuthVerifySchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  otp: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The OTP provided by the user.' }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export const DemoAuthVerifyResponseSchema = t.Object({
  details: t.Optional(
    t.Object({
      access_token: t.String({
        example: 'bc125c212a4b03a9a188a858be5a163f379e878a',
        description: 'The access token that can be used to call the DigiLocker APIs.',
      }),
      expires_in: t.String({
        example: 3600,
        description: 'The duration in seconds for which the access token is valid.',
      }),
      refresh_token: t.String({
        example: 'a47ab18c593703e4f83a274694db7422a8cfcb8f',
        description:
          'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
      }),
      scope: t.String({ example: '', description: 'Scope of the token' }),
      token_type: t.String({
        example: 'Bearer',
        description: 'The type of token which will always be Bearer.',
      }),
    }),
  ),
})

export const DeviceAccessTokenSchema = t.Object({
  client_id: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  device_code: t.Optional(
    t.String({
      description:
        'The device verification code. The device_code field from Get Device Code Response.',
    }),
  ),
  dl_otp: t.Optional(t.String({ description: 'The OTP collected from the user' })),
  grant_type: t.Optional(
    t.String({
      example: 'urn:ietf:params:oauth:grant-type:device_code',
      description: 'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
    }),
  ),
})

export const DeviceAuthorizationCodeSchema = t.Object({
  client_id: t.Optional(t.String()),
  dl_mobile: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
    }),
  ),
  dl_username: t.Optional(
    t.String({
      description:
        'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
    }),
  ),
  response_type: t.Optional(
    t.String({ example: 'device_code', description: 'The parameter must be set to device_code.' }),
  ),
})

export const DeviceAuthorizationCodeResponseSchema = t.Object({
  device_code: t.String({ example: '74tq5miHKB', description: 'The device verification code.' }),
  dl_masked_email: t.String({
    example: 'xxxxxx@gmail.com',
    description: 'The masked email on which the OTP is sent.',
  }),
  dl_masked_mobile: t.Integer({
    maximum: 9007199254740991,
    example: 'XXXXXX1234',
    description: 'The masked mobile number on which the OTP is sent.',
  }),
  expires_in: t.Integer({
    maximum: 9007199254740991,
    example: 600,
    description: 'The duration in seconds for which the code is valid.',
  }),
})

export const DocTypeSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  orgid: t.Optional(
    t.String({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export const DocTypeResponseSchema = t.Object({
  documents: t.Array(
    t.Object({ description: t.String({ minLength: 1 }), doctype: t.String({ minLength: 1 }) }),
    { minItems: 1, uniqueItems: true },
  ),
})

export const EaadharXamlSchemaSchema = t.Object({
  KycRes: t.Object({
    Rar: t.String({ minLength: 1 }),
    Signature: t.Object({
      KeyInfo: t.Object({
        X509Data: t.Object({
          X509Certificate: t.String({ minLength: 1 }),
          X509SubjectName: t.String({ minLength: 1 }),
        }),
      }),
      SignatureValue: t.String({ minLength: 1 }),
      SignedInfo: t.Object({
        CanonicalizationMethod: t.Object({ Algorithm: t.String({ minLength: 1 }) }),
        Reference: t.Object({
          DigestMethod: t.Object({ Algorithm: t.String({ minLength: 1 }) }),
          DigestValue: t.String({ minLength: 1 }),
          Transforms: t.Object({ Transform: t.Object({ Algorithm: t.String({ minLength: 1 }) }) }),
          URI: t.String(),
        }),
        SignatureMethod: t.Object({ Algorithm: t.String({ minLength: 1 }) }),
      }),
      xmlns: t.String({ minLength: 1 }),
    }),
    UidData: t.Object({
      LData: t.Object({
        co: t.String({ minLength: 1 }),
        country: t.String({ minLength: 1 }),
        dist: t.String({ minLength: 1 }),
        lang: t.String({ minLength: 1 }),
        lm: t.String({ minLength: 1 }),
        loc: t.String({ minLength: 1 }),
        name: t.String({ minLength: 1 }),
        pc: t.String({ minLength: 1 }),
        state: t.String({ minLength: 1 }),
        vtc: t.String({ minLength: 1 }),
      }),
      Pht: t.String({ minLength: 1 }),
      Poa: t.Object({
        co: t.String({ minLength: 1 }),
        country: t.String({ minLength: 1 }),
        dist: t.String({ minLength: 1 }),
        lm: t.String({ minLength: 1 }),
        loc: t.String({ minLength: 1 }),
        pc: t.String({ minLength: 1 }),
        state: t.String({ minLength: 1 }),
        vtc: t.String({ minLength: 1 }),
      }),
      Poi: t.Object({
        dob: t.String({ minLength: 1 }),
        gender: t.String({ minLength: 1 }),
        name: t.String({ minLength: 1 }),
      }),
      Prn: t.Object({ text: t.String({ minLength: 1 }), type: t.String({ minLength: 1 }) }),
      tkn: t.String({ minLength: 1 }),
      uid: t.String({ minLength: 1 }),
    }),
    code: t.String({ minLength: 1 }),
    ret: t.String({ minLength: 1 }),
    ts: t.String({ minLength: 1 }),
    ttl: t.String({ minLength: 1 }),
    txn: t.String({ minLength: 1 }),
  }),
})

export const FileUploadSchema = t.Object({
  'Content-Type': t.Optional(
    t.String({
      description:
        'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
    }),
  ),
})

export const FileUploadResponseSchema = t.Object({
  details: t.Optional(
    t.Object({
      Path: t.String({
        description: 'The destination path of the file in DigiLocker including filename.',
      }),
      size: t.String({ description: 'Size of file.' }),
    }),
  ),
})

export const GetStatisticsSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export const GetStatisticsResponseSchema = t.Object({
  authentic_documents: t.String({
    example: '3520475277',
    description: 'Count of authentic documents available through DigiLocker.',
  }),
  count_as_on: t.String({
    example: '31072019',
    description: 'The date on which this statistics is generated.',
  }),
  issuers: t.String({
    example: '134',
    description: 'Count of issuer organizations registered on DigiLocker.',
  }),
  monthwise_registations: t.Object(
    {
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '124794',
          description: 'Count of cumulative user registrations in the given month.',
        }),
      ),
      details2: t.Optional(
        t.Object({
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '124794',
              description: 'Count of cumulative user registrations in the given month.',
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '18496',
              description: 'Unique id of the list item.',
            }),
          ),
          month: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '5',
              description: 'Month of the year in numeric format with January as 1',
            }),
          ),
          year: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2018',
              description: 'Year in YYYY format',
            }),
          ),
        }),
      ),
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '18496',
          description: 'Unique id of the list item.',
        }),
      ),
      month: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '5',
          description: 'Month of the year in numeric format with January as 1',
        }),
      ),
      year: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '2018',
          description: 'Year in YYYY format',
        }),
      ),
    },
    { description: 'List of last 12 months cumulative user registrations' },
  ),
  requestors: t.String({
    example: '45',
    description: 'Count of requester organizations registered on DigiLocker.',
  }),
  users: t.String({ example: '25873490', description: 'Count of registered users on DigiLocker.' }),
  yearwise_authentic_documents: t.Object(
    {
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '10134567',
          description: 'Count of cumulative user authentic documents in\n  the given year.',
        }),
      ),
      details: t.Optional(
        t.Object({
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '1000548093',
              description: 'Count of cumulative user authentic documents in the given year.',
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '18350',
              description: 'Unique id of the list item.',
            }),
          ),
          year: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2017',
              description: 'Year in YYYY format.',
            }),
          ),
        }),
      ),
      details1: t.Optional(
        t.Object({
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2410543684',
              description: 'Count of cumulative user authentic documents in the given year.',
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '18354',
              description: 'Unique id of the list item.',
            }),
          ),
          year: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2018',
              description: 'Year in YYYY format.',
            }),
          ),
        }),
      ),
      details2: t.Optional(
        t.Object({
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '3520475277',
              description: 'Count of cumulative user authentic documents in the given year.  ',
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '18567',
              description: 'Unique id of the list item.',
            }),
          ),
          year: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: '2019',
              description: 'Year in YYYY format.',
            }),
          ),
        }),
      ),
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '18347',
          description: 'Unique id of the list item.',
        }),
      ),
      year: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '2016',
          description: 'Year in YYYY format.',
        }),
      ),
    },
    { description: 'List of cumulative year-wise counts of authentic documents in DigiLocker.' },
  ),
})

export const IssuerSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export const IssuerResponseSchema = t.Object({
  issuers: t.Array(
    t.Object({
      categories: t.String({ minLength: 1 }),
      description: t.String(),
      issuerid: t.String({ minLength: 1 }),
      name: t.String({ minLength: 1 }),
      orgid: t.String({ minLength: 1 }),
    }),
    { minItems: 1, uniqueItems: true },
  ),
})

export const PullDocumentSchemaSchema = t.Object({
  chasis_no: t.Optional(
    t.String({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    }),
  ),
  consent: t.Optional(
    t.String({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    }),
  ),
  doctype: t.Optional(
    t.String({ description: 'A 5 character unique document type provided by DigiLocker.' }),
  ),
  orgid: t.Optional(
    t.String({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
    }),
  ),
  reg_no: t.Optional(
    t.String({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    }),
  ),
})

export const PushUriSchema = t.Object({
  action: t.Optional(
    t.String({
      description:
        'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
    }),
  ),
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  digilockerid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
    }),
  ),
  docid: t.Optional(
    t.String({
      description:
        'A unique number of the document. This id will be unique within the document type issued by the issuer.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  issuedate: t.Optional(
    t.String({ description: 'The issue date of the document in DDMMYYYY format.' }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uri: t.Optional(t.String({ description: 'This is the unique identifier of the document.' })),
  validfrom: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
    }),
  ),
  validto: t.Optional(
    t.String({ description: 'The expiry date of the document in DDMMYYYY format.' }),
  ),
})

export const RefreshAccessTokenSchema = t.Object({
  grant_type: t.String({ example: 'refresh_token' }),
  refresh_Token: t.String({ example: 'a47ab18c593703e4f83a274694db7422a8cfcb8f' }),
})

export const RefreshTokenSchema = t.Object({
  client_id: t.String({ example: 'ABCDEFG' }),
  client_secret: t.String({ example: 'a123456abcdeghijk7890' }),
  grant_type: t.Literal('refresh_token'),
  refresh_token: t.String({ example: 'ca82123a5476aa2f5e4638957c0ecc55c6ec07c1' }),
})

export const Response1Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_inactive' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response10Schema = t.Object({
  error: t.Optional(t.String({ description: 'mobile_exists' })),
  error_description: t.Optional(
    t.String({ description: 'A DigiLocker account already exists with this mobile number.' }),
  ),
})

export const Response11Schema = t.Object({
  error: t.Optional(t.String({ description: 'auth_failure' })),
  error_description: t.Optional(
    t.String({
      description:
        'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
    }),
  ),
})

export const Response12Schema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_parameter' })),
  error_description: t.Optional(
    t.String({
      description:
        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
    }),
  ),
})

export const Response13Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_configerror' })),
  error_description: t.Optional(
    t.String({
      description: 'The issuer service is not available. Please contact DigiLocker support.',
    }),
  ),
})

export const Response14Schema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_orgid' })),
  error_description: t.Optional(
    t.String({ description: 'The orgid parameter is missing or invalid.' }),
  ),
})

export const Response15Schema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_doctype' })),
  error_description: t.Optional(
    t.String({ description: 'The doctype parameter is missing or invalid.' }),
  ),
})

export const Response16Schema = t.Object({
  error: t.Optional(t.String({ description: 'pull_response_pending' })),
  error_description: t.Optional(
    t.String({
      description:
        'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
    }),
  ),
})

export const Response17Schema = t.Object({
  error: t.Optional(t.String({ description: 'uri_exists' })),
  error_description: t.Optional(
    t.String({ description: 'This document already exists in your Issued Documents.' }),
  ),
})

export const Response18Schema = t.Object({
  error: t.Optional(t.String({ description: 'aadhaar_not_linked' })),
  error_description: t.Optional(
    t.String({
      description:
        'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
    }),
  ),
})

export const Response2Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_unpublished' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response3Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_unresponsive' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response4Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_configerror' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response5Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_resperror' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response6Schema = t.Object({
  error: t.Optional(t.String({ description: 'repository_service_exception' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const Response7Schema = t.Object({
  error: t.Optional(t.String({ description: 'parameter_missing' })),
  error_description: t.Optional(
    t.String({ description: 'One or more of the mandatory parameters is missing' }),
  ),
})

export const Response8Schema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_ts' })),
  error_description: t.Optional(t.String({ description: 'Timestamp parameter is invalid' })),
})

export const Response9Schema = t.Object({
  error: t.Optional(t.String({ description: 'hmac_mismatch' })),
  error_description: t.Optional(t.String({ description: 'HMAC does not match' })),
})

export const ResponseFiveSchema = t.Object({
  error: t.Optional(t.String({ description: 'otp_error' })),
  error_description: t.Optional(
    t.String({
      description:
        'OTP could not be sent as the account may not have a valid mobile or a valid email.',
    }),
  ),
})

export const ResponseFourSchema = t.Object({
  error: t.Optional(t.String({ description: 'multiple_mobile_accounts' })),
  error_description: t.Optional(
    t.String({
      description:
        'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
    }),
  ),
})

export const ResponseOneSchema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_response_type' })),
  error_description: t.Optional(
    t.String({ description: 'The response_type parameter is invalid' }),
  ),
})

export const ResponseSevenSchema = t.Object({
  error: t.Optional(t.String({ description: 'partner_service_unresponsive' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const ResponseSixSchema = t.Object({
  error: t.Optional(t.String({ description: 'unexpected_error' })),
  error_description: t.Optional(t.String({ description: 'Internal server error' })),
})

export const ResponseThreeSchema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_mobile' })),
  error_description: t.Optional(t.String({ description: 'The dl_mobile parameter is invalid' })),
})

export const ResponseTwoSchema = t.Object({
  error: t.Optional(t.String({ description: 'invalid_username' })),
  error_description: t.Optional(t.String({ description: 'The dl_username parameter is invalid' })),
})

export const SearchParametersSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  doctype: t.Optional(
    t.String({ description: 'A 5 character unique document type provided by DigiLocker.' }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  orgid: t.Optional(
    t.String({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
})

export const SearchParametersResponseSchema = t.Array(
  t.Object({
    example: t.String({ minLength: 1 }),
    label: t.String({ minLength: 1 }),
    paramname: t.String({ minLength: 1 }),
    valuelist: t.Optional(t.Unknown()),
  }),
  { minItems: 1, uniqueItems: true },
)

export const VerifyAccountSchema = t.Object({
  clientid: t.Optional(
    t.String({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    }),
  ),
  hmac: t.Optional(
    t.File({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    }),
  ),
  mobile: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
  ts: t.Optional(
    t.String({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    }),
  ),
  uid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    }),
  ),
})

export const VerifyAccountResponseSchema = t.Object({
  digilockerid: t.String({
    example: '123e4567-e89b-12d3-a456-426655440000',
    description: 'A unique 36 character DigiLocker Id of the user account.',
  }),
  registered: t.String({
    example: 'true',
    description:
      'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
  }),
})

export const XMLFormatSchemaSchema = t.Object({
  CertificateData: t.Array(t.Object({})),
  Signature: t.Object({
    KeyInfo: t.Object({ X509Data: t.Optional(t.Unknown()) }),
    SignatureValue: t.Optional(t.Unknown()),
    SignedInfo: t.Optional(t.Unknown()),
  }),
})
