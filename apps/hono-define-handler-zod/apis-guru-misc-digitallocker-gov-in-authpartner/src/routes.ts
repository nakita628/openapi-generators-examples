import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessResponseSchema = z.object({
  access_token: z
    .string()
    .meta({
      description: 'The access token that can be used to call the DigiLocker APIs.',
      examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
    }),
  digilocker_id: z
    .string()
    .meta({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      examples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
  dob: z
    .int()
    .meta({
      description:
        'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
      examples: ['31121970'],
    }),
  eaadhar: z
    .enum(['Y', 'N'])
    .meta({
      description:
        'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
    }),
  expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The duration in seconds for which the access token is valid',
      examples: [3600],
    }),
  gender: z
    .enum(['M', 'F', 'T'])
    .meta({
      description:
        'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
    }),
  name: z
    .string()
    .meta({
      description: 'The name of the user as registered with DigiLocker.',
      examples: ['Sunil Kumar'],
    }),
  reference_key: z
    .string()
    .meta({
      description: 'A unique reference of the user account.',
      examples: ['1c66bec26364cd6fefaabc6cae91840a'],
    }),
  refresh_token: z
    .string()
    .meta({
      description:
        'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
      examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
    }),
  scope: z.string().meta({ description: 'Scope of the token.' }),
  token_type: z
    .string()
    .meta({ description: 'The type of token which will always be Bearer.', examples: ['Bearer'] }),
})

export type AccessResponse = z.infer<typeof AccessResponseSchema>

export const AccessTokenSchema = z.object({
  client_id: z.string().meta({ examples: ['ABCDEFG'] }),
  client_secret: z.string().meta({ examples: ['a123456abcdeghijk7890'] }),
  code: z
    .string()
    .meta({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] })
    .exactOptional(),
  code_verifier: z
    .string()
    .meta({ examples: ['a123456abca'] })
    .exactOptional(),
  grant_type: z.literal('authorization_code'),
  redirect_uri: z
    .string()
    .meta({ examples: ['https://ndh.digitallocker.gov.in/oauth2-redirect.html'] })
    .exactOptional(),
})

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AuthTokenResponseSchema = z.object({
  access_token: z
    .string()
    .meta({
      description: 'The access token that can be used to call the\n    DigiLocker APIs.',
      examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
    }),
  expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The duration in seconds for which the access token is\n            valid.',
      examples: [3600],
    }),
  refresh_token: z
    .string()
    .meta({
      description:
        'The refresh token used to refresh the above access\n  token when it expires. This will value will be\n  returned only in case of web applications and not be\n  returned for limited input devices.',
      examples: ['ad6f4004cc3e53f56bda391fe485fc4d32928061'],
    }),
  scope: z.string().meta({ description: 'Scope of the token.' }),
  token_type: z
    .string()
    .meta({ description: 'The type of token which will always be Bearer.', examples: ['Bearer'] }),
})

export type AuthTokenResponse = z.infer<typeof AuthTokenResponseSchema>

export const DemoAuthSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  consent: z
    .string()
    .meta({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    })
    .exactOptional(),
  demoauth: z
    .string()
    .meta({
      description:
        'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
    })
    .exactOptional(),
  dob: z
    .int()
    .meta({
      description: 'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
    })
    .exactOptional(),
  gender: z
    .enum(['M', 'F', 'T'])
    .meta({
      description:
        'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  mobile: z
    .int()
    .meta({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'This is name of the user as mentioned in Aadhaar.' })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
  uid: z
    .int()
    .meta({
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    })
    .exactOptional(),
  verification: z
    .string()
    .meta({
      description:
        'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
    })
    .exactOptional(),
})

export type DemoAuth = z.infer<typeof DemoAuthSchema>

export const DemoAuthResponseSchema = z.object({
  details: z
    .object({
      access_token: z
        .string()
        .meta({
          description: 'The access token that can be used to call the DigiLocker APIs.',
          examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
        }),
      expires_in: z
        .string()
        .meta({
          description: 'The duration in seconds for which the access token is valid.',
          examples: [3600],
        }),
      mobile: z
        .int()
        .meta({
          description:
            'The masked mobile number of the user on which the OTP has been sent.           ',
          examples: ['******3712'],
        }),
      refresh_token: z
        .string()
        .meta({
          description:
            'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
          examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
        }),
      scope: z.string().meta({ description: 'Scope of the token', examples: [''] }),
      token_type: z
        .string()
        .meta({
          description: 'The type of token which will always be Bearer.',
          examples: ['Bearer'],
        }),
    })
    .exactOptional(),
})

export type DemoAuthResponse = z.infer<typeof DemoAuthResponseSchema>

export const DemoAuthVerifySchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  mobile: z
    .int()
    .meta({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    })
    .exactOptional(),
  otp: z.int().meta({ description: 'The OTP provided by the user.' }).exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
})

export type DemoAuthVerify = z.infer<typeof DemoAuthVerifySchema>

export const DemoAuthVerifyResponseSchema = z.object({
  details: z
    .object({
      access_token: z
        .string()
        .meta({
          description: 'The access token that can be used to call the DigiLocker APIs.',
          examples: ['bc125c212a4b03a9a188a858be5a163f379e878a'],
        }),
      expires_in: z
        .string()
        .meta({
          description: 'The duration in seconds for which the access token is valid.',
          examples: [3600],
        }),
      refresh_token: z
        .string()
        .meta({
          description:
            'The refresh token used to refresh the above access token when it expires. Please refer to Refresh Access Token API for more details.',
          examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'],
        }),
      scope: z.string().meta({ description: 'Scope of the token', examples: [''] }),
      token_type: z
        .string()
        .meta({
          description: 'The type of token which will always be Bearer.',
          examples: ['Bearer'],
        }),
    })
    .exactOptional(),
})

export type DemoAuthVerifyResponse = z.infer<typeof DemoAuthVerifyResponseSchema>

export const DeviceAccessTokenSchema = z.object({
  client_id: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  device_code: z
    .string()
    .meta({
      description:
        'The device verification code. The device_code field from Get Device Code Response.',
    })
    .exactOptional(),
  dl_otp: z.string().meta({ description: 'The OTP collected from the user' }).exactOptional(),
  grant_type: z
    .string()
    .meta({
      description: 'The grant type, which must be “urn:ietf:params:oauth:grant-type:device_code”.',
      examples: ['urn:ietf:params:oauth:grant-type:device_code'],
    })
    .exactOptional(),
})

export type DeviceAccessToken = z.infer<typeof DeviceAccessTokenSchema>

export const DeviceAuthorizationCodeSchema = z.object({
  client_id: z.string().exactOptional(),
  dl_mobile: z
    .int()
    .meta({
      description:
        'Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.',
    })
    .exactOptional(),
  dl_username: z
    .string()
    .meta({
      description:
        'DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ',
    })
    .exactOptional(),
  response_type: z
    .string()
    .meta({ description: 'The parameter must be set to device_code.', examples: ['device_code'] })
    .exactOptional(),
})

export type DeviceAuthorizationCode = z.infer<typeof DeviceAuthorizationCodeSchema>

export const DeviceAuthorizationCodeResponseSchema = z.object({
  device_code: z
    .string()
    .meta({ description: 'The device verification code.', examples: ['74tq5miHKB'] }),
  dl_masked_email: z
    .string()
    .meta({
      description: 'The masked email on which the OTP is sent.',
      examples: ['xxxxxx@gmail.com'],
    }),
  dl_masked_mobile: z
    .int()
    .meta({
      description: 'The masked mobile number on which the OTP is sent.',
      examples: ['XXXXXX1234'],
    }),
  expires_in: z
    .int()
    .meta({ description: 'The duration in seconds for which the code is valid.', examples: [600] }),
})

export type DeviceAuthorizationCodeResponse = z.infer<typeof DeviceAuthorizationCodeResponseSchema>

export const DocTypeSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  orgid: z
    .string()
    .meta({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
})

export type DocType = z.infer<typeof DocTypeSchema>

export const DocTypeResponseSchema = z.object({
  documents: z
    .array(z.object({ description: z.string().min(1), doctype: z.string().min(1) }))
    .min(1)
    .refine((val) => new Set(val).size === val.length),
})

export type DocTypeResponse = z.infer<typeof DocTypeResponseSchema>

export const EaadharXamlSchemaSchema = z.object({
  KycRes: z.object({
    Rar: z.string().min(1),
    Signature: z.object({
      KeyInfo: z.object({
        X509Data: z.object({
          X509Certificate: z.string().min(1),
          X509SubjectName: z.string().min(1),
        }),
      }),
      SignatureValue: z.string().min(1),
      SignedInfo: z.object({
        CanonicalizationMethod: z.object({ Algorithm: z.string().min(1) }),
        Reference: z.object({
          DigestMethod: z.object({ Algorithm: z.string().min(1) }),
          DigestValue: z.string().min(1),
          Transforms: z.object({ Transform: z.object({ Algorithm: z.string().min(1) }) }),
          URI: z.string(),
        }),
        SignatureMethod: z.object({ Algorithm: z.string().min(1) }),
      }),
      xmlns: z.string().min(1),
    }),
    UidData: z.object({
      LData: z.object({
        co: z.string().min(1),
        country: z.string().min(1),
        dist: z.string().min(1),
        lang: z.string().min(1),
        lm: z.string().min(1),
        loc: z.string().min(1),
        name: z.string().min(1),
        pc: z.string().min(1),
        state: z.string().min(1),
        vtc: z.string().min(1),
      }),
      Pht: z.string().min(1),
      Poa: z.object({
        co: z.string().min(1),
        country: z.string().min(1),
        dist: z.string().min(1),
        lm: z.string().min(1),
        loc: z.string().min(1),
        pc: z.string().min(1),
        state: z.string().min(1),
        vtc: z.string().min(1),
      }),
      Poi: z.object({ dob: z.string().min(1), gender: z.string().min(1), name: z.string().min(1) }),
      Prn: z.object({ text: z.string().min(1), type: z.string().min(1) }),
      tkn: z.string().min(1),
      uid: z.string().min(1),
    }),
    code: z.string().min(1),
    ret: z.string().min(1),
    ts: z.string().min(1),
    ttl: z.string().min(1),
    txn: z.string().min(1),
  }),
})

export type EaadharXamlSchema = z.infer<typeof EaadharXamlSchemaSchema>

export const FileUploadSchema = z.object({
  'Content-Type': z
    .string()
    .meta({
      description:
        'The mime type of the file e.g. image/jpg, image/jpeg, image/png, application/pdf.',
    })
    .exactOptional(),
})

export type FileUpload = z.infer<typeof FileUploadSchema>

export const FileUploadResponseSchema = z.object({
  details: z
    .object({
      Path: z
        .string()
        .meta({
          description: 'The destination path of the file in DigiLocker including filename.',
        }),
      size: z.string().meta({ description: 'Size of file.' }),
    })
    .exactOptional(),
})

export type FileUploadResponse = z.infer<typeof FileUploadResponseSchema>

export const GetStatisticsSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
})

export type GetStatistics = z.infer<typeof GetStatisticsSchema>

export const GetStatisticsResponseSchema = z
  .looseObject({
    authentic_documents: z
      .string()
      .meta({
        description: 'Count of authentic documents available through DigiLocker.',
        examples: ['3520475277'],
      }),
    count_as_on: z
      .string()
      .meta({
        description: 'The date on which this statistics is generated.',
        examples: ['31072019'],
      }),
    issuers: z
      .string()
      .meta({
        description: 'Count of issuer organizations registered on DigiLocker.',
        examples: ['134'],
      }),
    monthwise_registations: z
      .object({
        count: z
          .int()
          .meta({
            description: 'Count of cumulative user registrations in the given month.',
            examples: ['124794'],
          })
          .exactOptional(),
        details2: z
          .object({
            count: z
              .int()
              .meta({
                description: 'Count of cumulative user registrations in the given month.',
                examples: ['124794'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'Unique id of the list item.', examples: ['18496'] })
              .exactOptional(),
            month: z
              .int()
              .meta({
                description: 'Month of the year in numeric format with January as 1',
                examples: ['5'],
              })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Year in YYYY format', examples: ['2018'] })
              .exactOptional(),
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'Unique id of the list item.', examples: ['18496'] })
          .exactOptional(),
        month: z
          .int()
          .meta({
            description: 'Month of the year in numeric format with January as 1',
            examples: ['5'],
          })
          .exactOptional(),
        year: z
          .int()
          .meta({ description: 'Year in YYYY format', examples: ['2018'] })
          .exactOptional(),
      })
      .meta({ description: 'List of last 12 months cumulative user registrations' }),
    requestors: z
      .string()
      .meta({
        description: 'Count of requester organizations registered on DigiLocker.',
        examples: ['45'],
      }),
    users: z
      .string()
      .meta({ description: 'Count of registered users on DigiLocker.', examples: ['25873490'] }),
    yearwise_authentic_documents: z
      .object({
        count: z
          .int()
          .meta({
            description: 'Count of cumulative user authentic documents in\n  the given year.',
            examples: ['10134567'],
          })
          .exactOptional(),
        details: z
          .object({
            count: z
              .int()
              .meta({
                description: 'Count of cumulative user authentic documents in the given year.',
                examples: ['1000548093'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'Unique id of the list item.', examples: ['18350'] })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Year in YYYY format.', examples: ['2017'] })
              .exactOptional(),
          })
          .exactOptional(),
        details1: z
          .object({
            count: z
              .int()
              .meta({
                description: 'Count of cumulative user authentic documents in the given year.',
                examples: ['2410543684'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'Unique id of the list item.', examples: ['18354'] })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Year in YYYY format.', examples: ['2018'] })
              .exactOptional(),
          })
          .exactOptional(),
        details2: z
          .object({
            count: z
              .int()
              .meta({
                description: 'Count of cumulative user authentic documents in the given year.  ',
                examples: ['3520475277'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'Unique id of the list item.', examples: ['18567'] })
              .exactOptional(),
            year: z
              .int()
              .meta({ description: 'Year in YYYY format.', examples: ['2019'] })
              .exactOptional(),
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'Unique id of the list item.', examples: ['18347'] })
          .exactOptional(),
        year: z
          .int()
          .meta({ description: 'Year in YYYY format.', examples: ['2016'] })
          .exactOptional(),
      })
      .meta({
        description: 'List of cumulative year-wise counts of authentic documents in DigiLocker.',
      }),
  })
  .refine((val) => ['id', 'month', 'year', 'count'].every((key) => key in val))

export type GetStatisticsResponse = z.infer<typeof GetStatisticsResponseSchema>

export const IssuerSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
})

export type Issuer = z.infer<typeof IssuerSchema>

export const IssuerResponseSchema = z.object({
  issuers: z
    .array(
      z.object({
        categories: z.string().min(1),
        description: z.string(),
        issuerid: z.string().min(1),
        name: z.string().min(1),
        orgid: z.string().min(1),
      }),
    )
    .min(1)
    .refine((val) => new Set(val).size === val.length),
})

export type IssuerResponse = z.infer<typeof IssuerResponseSchema>

export const PullDocumentSchemaSchema = z.object({
  chasis_no: z
    .string()
    .meta({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    })
    .exactOptional(),
  consent: z
    .string()
    .meta({
      description:
        'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
    })
    .exactOptional(),
  doctype: z
    .string()
    .meta({ description: 'A 5 character unique document type provided by DigiLocker.' })
    .exactOptional(),
  orgid: z
    .string()
    .meta({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned above.',
    })
    .exactOptional(),
  reg_no: z
    .string()
    .meta({
      description:
        'Other parameters required for fetching a document as listed in paramname field of Get Search Parameters API.',
    })
    .exactOptional(),
})

export type PullDocumentSchema = z.infer<typeof PullDocumentSchemaSchema>

export const PushUriSchema = z.object({
  action: z
    .string()
    .meta({
      description:
        'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
    })
    .exactOptional(),
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  digilockerid: z
    .int()
    .meta({
      description:
        'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
    })
    .exactOptional(),
  docid: z
    .string()
    .meta({
      description:
        'A unique number of the document. This id will be unique within the document type issued by the issuer.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  issuedate: z
    .string()
    .meta({ description: 'The issue date of the document in DDMMYYYY format.' })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'This is the unique identifier of the document.' })
    .exactOptional(),
  validfrom: z
    .int()
    .meta({
      description:
        'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
    })
    .exactOptional(),
  validto: z
    .string()
    .meta({ description: 'The expiry date of the document in DDMMYYYY format.' })
    .exactOptional(),
})

export type PushUri = z.infer<typeof PushUriSchema>

export const RefreshAccessTokenSchema = z.object({
  grant_type: z.string().meta({ examples: ['refresh_token'] }),
  refresh_Token: z.string().meta({ examples: ['a47ab18c593703e4f83a274694db7422a8cfcb8f'] }),
})

export type RefreshAccessToken = z.infer<typeof RefreshAccessTokenSchema>

export const RefreshTokenSchema = z.object({
  client_id: z.string().meta({ examples: ['ABCDEFG'] }),
  client_secret: z.string().meta({ examples: ['a123456abcdeghijk7890'] }),
  grant_type: z.literal('refresh_token'),
  refresh_token: z.string().meta({ examples: ['ca82123a5476aa2f5e4638957c0ecc55c6ec07c1'] }),
})

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const Response1Schema = z.object({
  error: z.string().meta({ description: 'repository_service_inactive' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response1 = z.infer<typeof Response1Schema>

export const Response10Schema = z.object({
  error: z.string().meta({ description: 'mobile_exists' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'A DigiLocker account already exists with this mobile number.' })
    .exactOptional(),
})

export type Response10 = z.infer<typeof Response10Schema>

export const Response11Schema = z.object({
  error: z.string().meta({ description: 'auth_failure' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'The data on Aadhaar does not match with one or more of Aadhaar, Name, DOB and Gender data provided. Aadhaar demographic authentication failure.',
    })
    .exactOptional(),
})

export type Response11 = z.infer<typeof Response11Schema>

export const Response12Schema = z.object({
  error: z.string().meta({ description: 'invalid_parameter' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  uid parameter is missing or invalid  Name parameter is missing or invalid  Dob parameter is missing or invalid  Gender parameter is missing or invalid  Mobile parameter is missing or invalid  Verification parameter is missing or invalid  Consent parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
    })
    .exactOptional(),
})

export type Response12 = z.infer<typeof Response12Schema>

export const Response13Schema = z.object({
  error: z.string().meta({ description: 'repository_service_configerror' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description: 'The issuer service is not available. Please contact DigiLocker support.',
    })
    .exactOptional(),
})

export type Response13 = z.infer<typeof Response13Schema>

export const Response14Schema = z.object({
  error: z.string().meta({ description: 'invalid_orgid' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'The orgid parameter is missing or invalid.' })
    .exactOptional(),
})

export type Response14 = z.infer<typeof Response14Schema>

export const Response15Schema = z.object({
  error: z.string().meta({ description: 'invalid_doctype' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'The doctype parameter is missing or invalid.' })
    .exactOptional(),
})

export type Response15 = z.infer<typeof Response15Schema>

export const Response16Schema = z.object({
  error: z.string().meta({ description: 'pull_response_pending' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'The details provided above do not exactly match with the details on the certificate. Your request has been forwarded to the Issuer department. The Issuer department will verify the details provided above. If the verification is successful, your certificate will be made available in the Issued Documents section of your DigiLocker.',
    })
    .exactOptional(),
})

export type Response16 = z.infer<typeof Response16Schema>

export const Response17Schema = z.object({
  error: z.string().meta({ description: 'uri_exists' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'This document already exists in your Issued Documents.' })
    .exactOptional(),
})

export type Response17 = z.infer<typeof Response17Schema>

export const Response18Schema = z.object({
  error: z.string().meta({ description: 'aadhaar_not_linked' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'To access issued documents, please link your Aadhaar number to your DigiLocker account.',
    })
    .exactOptional(),
})

export type Response18 = z.infer<typeof Response18Schema>

export const Response2Schema = z.object({
  error: z.string().meta({ description: 'repository_service_unpublished' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response2 = z.infer<typeof Response2Schema>

export const Response3Schema = z.object({
  error: z.string().meta({ description: 'repository_service_unresponsive' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response3 = z.infer<typeof Response3Schema>

export const Response4Schema = z.object({
  error: z.string().meta({ description: 'repository_service_configerror' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response4 = z.infer<typeof Response4Schema>

export const Response5Schema = z.object({
  error: z.string().meta({ description: 'repository_service_resperror' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response5 = z.infer<typeof Response5Schema>

export const Response6Schema = z.object({
  error: z.string().meta({ description: 'repository_service_exception' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type Response6 = z.infer<typeof Response6Schema>

export const Response7Schema = z.object({
  error: z.string().meta({ description: 'parameter_missing' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'One or more of the mandatory parameters is missing' })
    .exactOptional(),
})

export type Response7 = z.infer<typeof Response7Schema>

export const Response8Schema = z.object({
  error: z.string().meta({ description: 'invalid_ts' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'Timestamp parameter is invalid' })
    .exactOptional(),
})

export type Response8 = z.infer<typeof Response8Schema>

export const Response9Schema = z.object({
  error: z.string().meta({ description: 'hmac_mismatch' }).exactOptional(),
  error_description: z.string().meta({ description: 'HMAC does not match' }).exactOptional(),
})

export type Response9 = z.infer<typeof Response9Schema>

export const ResponseFiveSchema = z.object({
  error: z.string().meta({ description: 'otp_error' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'OTP could not be sent as the account may not have a valid mobile or a valid email.',
    })
    .exactOptional(),
})

export type ResponseFive = z.infer<typeof ResponseFiveSchema>

export const ResponseFourSchema = z.object({
  error: z.string().meta({ description: 'multiple_mobile_accounts' }).exactOptional(),
  error_description: z
    .string()
    .meta({
      description:
        'The mobile number provided is associated with more than one DigiLocker accounts. Please login using username.',
    })
    .exactOptional(),
})

export type ResponseFour = z.infer<typeof ResponseFourSchema>

export const ResponseOneSchema = z.object({
  error: z.string().meta({ description: 'invalid_response_type' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'The response_type parameter is invalid' })
    .exactOptional(),
})

export type ResponseOne = z.infer<typeof ResponseOneSchema>

export const ResponseSevenSchema = z.object({
  error: z.string().meta({ description: 'partner_service_unresponsive' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type ResponseSeven = z.infer<typeof ResponseSevenSchema>

export const ResponseSixSchema = z.object({
  error: z.string().meta({ description: 'unexpected_error' }).exactOptional(),
  error_description: z.string().meta({ description: 'Internal server error' }).exactOptional(),
})

export type ResponseSix = z.infer<typeof ResponseSixSchema>

export const ResponseThreeSchema = z.object({
  error: z.string().meta({ description: 'invalid_mobile' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'The dl_mobile parameter is invalid' })
    .exactOptional(),
})

export type ResponseThree = z.infer<typeof ResponseThreeSchema>

export const ResponseTwoSchema = z.object({
  error: z.string().meta({ description: 'invalid_username' }).exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'The dl_username parameter is invalid' })
    .exactOptional(),
})

export type ResponseTwo = z.infer<typeof ResponseTwoSchema>

export const SearchParametersSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  doctype: z
    .string()
    .meta({ description: 'A 5 character unique document type provided by DigiLocker.' })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  orgid: z
    .string()
    .meta({
      description:
        'The organization id for the issuer in DigiLocker. This organization id is returned in Get List of Issuers API mentioned earlier.',
    })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
})

export type SearchParameters = z.infer<typeof SearchParametersSchema>

export const SearchParametersResponseSchema = z
  .array(
    z.object({
      example: z.string().min(1),
      label: z.string().min(1),
      paramname: z.string().min(1),
      valuelist: z.any().exactOptional(),
    }),
  )
  .min(1)
  .refine((val) => new Set(val).size === val.length)

export type SearchParametersResponse = z.infer<typeof SearchParametersResponseSchema>

export const VerifyAccountSchema = z.object({
  clientid: z
    .string()
    .meta({
      description:
        'Provide the client id that was created during the application registration process on Partners Portal.',
    })
    .exactOptional(),
  hmac: z
    .file()
    .meta({
      description:
        'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
    })
    .exactOptional(),
  mobile: z
    .int()
    .meta({
      description:
        'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
    })
    .exactOptional(),
  ts: z
    .string()
    .meta({
      description:
        'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
    })
    .exactOptional(),
  uid: z
    .int()
    .meta({
      description:
        'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
    })
    .exactOptional(),
})

export type VerifyAccount = z.infer<typeof VerifyAccountSchema>

export const VerifyAccountResponseSchema = z.object({
  digilockerid: z
    .string()
    .meta({
      description: 'A unique 36 character DigiLocker Id of the user account.',
      examples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
  registered: z
    .string()
    .meta({
      description:
        'true indicates that the provided Aadhaar/mobile number is already registered and false indicates otherwise.',
      examples: ['true'],
    }),
})

export type VerifyAccountResponse = z.infer<typeof VerifyAccountResponseSchema>

export const XMLFormatSchemaSchema = z.object({
  CertificateData: z.array(z.object({})),
  Signature: z.object({
    KeyInfo: z.object({ X509Data: z.any().exactOptional() }),
    SignatureValue: z.any().exactOptional(),
    SignedInfo: z.any().exactOptional(),
  }),
})

export type XMLFormatSchema = z.infer<typeof XMLFormatSchemaSchema>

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
  form: z.object({
    action: z
      .string()
      .meta({
        description:
          'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
      })
      .exactOptional(),
    clientid: z
      .string()
      .meta({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      })
      .exactOptional(),
    digilockerid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
      })
      .exactOptional(),
    docid: z
      .string()
      .meta({
        description:
          'A unique number of the document. This id will be unique within the document type issued by the issuer.',
      })
      .exactOptional(),
    hmac: z
      .file()
      .meta({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      })
      .exactOptional(),
    issuedate: z
      .string()
      .meta({ description: 'The issue date of the document in DDMMYYYY format.' })
      .exactOptional(),
    ts: z
      .string()
      .meta({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'This is the unique identifier of the document.' })
      .exactOptional(),
    validfrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
      })
      .exactOptional(),
    validto: z
      .string()
      .meta({ description: 'The expiry date of the document in DDMMYYYY format.' })
      .exactOptional(),
  }),
  response: z.any(),
})

export const postAccount2VerifyHandler = defineHandler({
  form: z.object({
    clientid: z
      .string()
      .meta({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      })
      .exactOptional(),
    hmac: z
      .file()
      .meta({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      })
      .exactOptional(),
    mobile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      })
      .exactOptional(),
    ts: z
      .string()
      .meta({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      })
      .exactOptional(),
    uid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      })
      .exactOptional(),
  }),
  response: VerifyAccountResponseSchema,
})

export const getOauth21AuthorizeHandler = defineHandler({
  query: z.object({
    client_id: z.string().exactOptional(),
    response_type: z.string(),
    redirect_uri: z.string(),
    state: z.string(),
    Code_challenge: z
      .object({ parameter: z.enum(['Base64URL', 'SHA256']).exactOptional() })
      .meta({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] })
      .exactOptional(),
    Code_challenge_method: z
      .object({ parameter: z.literal('S256').exactOptional() })
      .exactOptional(),
    dl_flow: z.string().exactOptional(),
    Verified_mobile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    details: z
      .object({
        access_token: z.string(),
        expires_in: z.int(),
        scope: z.string(),
        token_type: z.string(),
      })
      .exactOptional(),
  }),
})

export const postOauth21CodeHandler = defineHandler({
  json: DeviceAuthorizationCodeSchema,
  response: DeviceAuthorizationCodeResponseSchema,
})

export const postOauth21FileUploadHandler = defineHandler({
  header: z.object({ path: z.string().exactOptional(), hmac: z.string().exactOptional() }),
  response: FileUploadResponseSchema,
})

export const getOauth21FileUriHandler = defineHandler({ param: z.object({ uri: z.string() }) })

export const getOauth21FilesIndexHandler = defineHandler({
  response: z.object({
    directory: z.string().min(1),
    items: z
      .array(
        z.object({
          date: z.string().min(1),
          description: z.string(),
          id: z
            .string()
            .min(1)
            .meta({ examples: [189079894] }),
          issuer: z.string(),
          mime: z.string(),
          name: z.string().min(1),
          parent: z.string().min(1),
          size: z.string().min(1),
          type: z.string().min(1),
          uri: z.string(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  }),
})

export const getOauth21FilesIssuedHandler = defineHandler({
  response: z.object({
    details: z
      .object({
        date: z
          .string()
          .meta({
            description:
              'This contains the date on which the certificate was last modified in DigiLocker.',
            examples: ['2015-05-12T15:50:38Z'],
          }),
        description: z
          .string()
          .meta({
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
            examples: ['Class XII Marksheet'],
          }),
        doctype: z
          .string()
          .meta({
            description: 'A 5 character unique document type provided by DigiLocker.',
            examples: ['HSCER'],
          }),
        issuer: z.string().meta({ description: 'The name of the issuer.', examples: ['CBSE'] }),
        issuerid: z
          .string()
          .meta({
            description: 'Unique DigiLocker issuer id as mentioned in the URI.',
            examples: ['in.gov.cbse'],
          }),
        mime: z
          .string()
          .meta({
            description:
              'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
            examples: ['application/pdf'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the certificate.', examples: ['Class XII Marksheet'] }),
        parent: z.string().meta({ description: 'This will be blank.', examples: [' '] }),
        size: z.string().meta({ description: 'This will be blank.', examples: [' '] }),
        type: z.string().meta({ description: 'String file.', examples: ['file'] }),
        uri: z
          .string()
          .meta({
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
            examples: ['in.gov.cbse-HSCER-201412345678'],
          }),
      })
      .exactOptional(),
  }),
})

export const getOauth21FilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    details: z
      .object({
        date: z
          .string()
          .meta({
            description: 'This contains the date of file upload in case of self uploaded documents',
            examples: ['2015-05-12T15:50:38Z'],
          }),
        description: z
          .string()
          .meta({
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
            examples: [''],
          }),
        id: z.int().meta({ description: 'The id if this item is a folder.', examples: ['5678'] }),
        issuer: z
          .string()
          .meta({
            description:
              'The name of the issuer. This is blank in case of uploaded documents and folders.',
            examples: [''],
          }),
        mime: z
          .string()
          .meta({
            description:
              'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
            examples: [''],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the file or folder.', examples: ['My Documents'] }),
        parent: z
          .string()
          .meta({ description: 'The id of the parent folder.', examples: ['1234'] }),
        size: z.string().meta({ description: 'Size of file or folder.', examples: ['366481'] }),
        type: z
          .string()
          .meta({
            description: 'String dir for folder and string file for file.',
            examples: ['dir'],
          }),
        uri: z
          .string()
          .meta({
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
            examples: [''],
          }),
      })
      .exactOptional(),
  }),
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
  response: z.object({ details: z.object({ uri: z.string() }).exactOptional() }),
})

export const postOauth21RevokeHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The token that needs to be revoked.' }),
    token_type_hint: z
      .enum(['refresh_token', 'access_token'])
      .meta({
        description:
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
      })
      .exactOptional(),
  }),
})

export const postOauth21TokenHandler = defineHandler({
  json: z.object({
    'Get access token using authorization code': AccessTokenSchema.exactOptional(),
    'Get access token using device code and OTP': DeviceAccessTokenSchema.exactOptional(),
    'Get access token using refresh token': RefreshTokenSchema.exactOptional(),
  }),
  response: AccessResponseSchema,
})

export const getOauth21UserHandler = defineHandler({
  response: z.object({
    details: z
      .looseObject({
        digilockerid: z
          .string()
          .meta({
            description: 'A unique 36 character DigiLocker Id of the user account.',
            examples: ['123e4567-e89b-12d3-a456-426655440000'],
          }),
        dob: z
          .string()
          .meta({
            description:
              'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
            examples: ['31121970'],
          }),
        eaadhar: z
          .enum(['Y', 'N'])
          .meta({
            description:
              'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
          })
          .exactOptional(),
        gender: z
          .enum(['M', 'F', 'T'])
          .meta({
            description:
              'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the user as registered with DigiLocker.',
            examples: ['Sunil Kumar'],
          }),
      })
      .refine((val) => ['eaadhaar'].every((key) => key in val))
      .exactOptional(),
  }),
})

export const getOauth21XmlUriHandler = defineHandler({ param: z.object({ uri: z.string() }) })

export const getOauth22FilesIssuedHandler = defineHandler({
  response: z.object({
    items: z
      .array(
        z.object({
          date: z.string().min(1),
          description: z.string().min(1),
          doctype: z.string().min(1),
          issuer: z.string().min(1),
          issuerid: z.string().min(1),
          mime: z.array(z.object({})).exactOptional(),
          name: z.string().min(1),
          parent: z.string(),
          size: z.string(),
          type: z.string().min(1),
          uri: z.string().min(1),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
    resource: z.string().min(1),
  }),
})

export const getOauth22XmlEaadhaarHandler = defineHandler({})

export const postSignup1DemoauthverifyHandler = defineHandler({
  form: z.object({
    clientid: z
      .string()
      .meta({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      })
      .exactOptional(),
    hmac: z
      .file()
      .meta({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      })
      .exactOptional(),
    mobile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      })
      .exactOptional(),
    otp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The OTP provided by the user.' })
      .exactOptional(),
    ts: z
      .string()
      .meta({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      })
      .exactOptional(),
  }),
  response: DemoAuthVerifyResponseSchema,
})

export const postSignup2DemoauthHandler = defineHandler({
  form: z.object({
    clientid: z
      .string()
      .meta({
        description:
          'Provide the client id that was created during the application registration process on Partners Portal.',
      })
      .exactOptional(),
    consent: z
      .string()
      .meta({
        description:
          'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
      })
      .exactOptional(),
    demoauth: z
      .string()
      .meta({
        description:
          'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
      })
      .exactOptional(),
    dob: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
      })
      .exactOptional(),
    gender: z
      .enum(['M', 'F', 'T'])
      .meta({
        description:
          'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
      })
      .exactOptional(),
    hmac: z
      .file()
      .meta({
        description:
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
      })
      .exactOptional(),
    mobile: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'This is name of the user as mentioned in Aadhaar.' })
      .exactOptional(),
    ts: z
      .string()
      .meta({
        description:
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
      })
      .exactOptional(),
    uid: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
      })
      .exactOptional(),
    verification: z
      .string()
      .meta({
        description:
          'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
      })
      .exactOptional(),
  }),
  response: DemoAuthResponseSchema,
})

export const postStatistics1CountsHandler = defineHandler({
  form: GetStatisticsSchema,
  response: GetStatisticsResponseSchema,
})
