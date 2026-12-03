import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessResponseSchema,
  AccessTokenSchema,
  DeviceAccessTokenSchema,
  DeviceAuthorizationCodeSchema,
  DeviceAuthorizationCodeResponseSchema,
  DocTypeSchema,
  DocTypeResponseSchema,
  EaadharXamlSchemaSchema,
  FileUploadResponseSchema,
  IssuerSchema,
  IssuerResponseSchema,
  PullDocumentSchemaSchema,
  RefreshTokenSchema,
  Response1Schema,
  Response13Schema,
  Response14Schema,
  Response15Schema,
  Response16Schema,
  Response17Schema,
  Response18Schema,
  Response2Schema,
  Response3Schema,
  Response4Schema,
  Response5Schema,
  Response6Schema,
  ResponseFiveSchema,
  ResponseFourSchema,
  ResponseOneSchema,
  ResponseSevenSchema,
  ResponseSixSchema,
  ResponseThreeSchema,
  ResponseTwoSchema,
  SearchParametersSchema,
  SearchParametersResponseSchema,
  XMLFormatSchemaSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/1/authorize',
    describeRoute({
      description:
        "Call to this API starts authorization flow using OAuth 2.0 protocol. This isn't an API call—it's a DigiLocker web page that lets the user sign in to DigiLocker and authorize your application to access user’s data. After the user decides whether or not to authorize your app, they will be redirected to the redirect link provided by your application.",
      operationId: 'Get Authorization Code id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'details?': type({
                    access_token: 'string',
                    expires_in: 'number.integer',
                    scope: 'string',
                    token_type: 'string',
                  }),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ oauthAuthorizeCode: [] }],
      summary: 'Get Authorization Code',
      tags: ['Authorization'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/code',
    describeRoute({
      description:
        'The client device calls the DigiLocker API to get the device code by providing the client_id issued to the device OEM and either the username or the mobile number of the user. DigiLocker responds with a device code and then sends an OTP on the mobile number and email address associated with the user’s account. The masked mobile number and email address is also sent in response. The device should use these values to notify the users about the mobile and email address on which the OTP has been sent.',
      operationId: 'Get Device Code id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceAuthorizationCodeResponseSchema) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(type(ResponseOneSchema).or(ResponseTwoSchema)).or(ResponseThreeSchema),
                ).or(ResponseFourSchema),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'The client_id parameter is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type(ResponseFiveSchema).or(ResponseSixSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Get Device Code',
      tags: ['Authorization API'],
    }),
    validator('json', DeviceAuthorizationCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/file/upload',
    describeRoute({
      description:
        'This API can be used to save/upload a file to uploaded documents in DigiLocker. The allowed file types are JPG, JPEG, PNG and PDF. The file size must not exceed 10MB.',
      operationId: 'Upload File to Locker id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileUploadResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?':
                    "'path_missing' | 'contenttype_missing' | 'hmac_missing' | 'filename_missing' | 'hmac_mismatch' | 'invalid_filename' | 'invalid_filesize' | 'invalid_filetype' | 'invalid_path' | 'file_data_missing' | 'mimetype_mismatch'",
                  'error_description?':
                    "'Path parameter is missing' | 'Content-Type parameter is missing' | 'HMAC parameter is missing' | 'Filename is missing in path parameter' | 'HMAC does not match' | 'Restricted characters are not allowed in file name' | 'The file size exceeds maximum allowed file size of 10MB' | 'The file type is not allowed' | 'The destination folder does not exist' | 'Missing file content in the request' | 'The mimetype provided in Content-Type parameter does not match with the mimetype of the file'",
                }),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('string').describe('unexpected_error'),
                  'error_description?': type('string').describe('Internal server error'),
                }),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload file to locker',
      tags: ['File APIs'],
    }),
    validator('header', type({ 'path?': 'string', 'hmac?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/file/:uri',
    describeRoute({
      description:
        'Returns a file from URI. This API can be used to fetch both issued document and uploaded document.',
      operationId: 'Get File from URI id',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(type('string')) },
            'image/jpeg': { schema: resolver(type('string')) },
            'image/jpg': { schema: resolver(type('string')) },
            'image/png': { schema: resolver(type('string')) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type(type(type(Response3Schema).or(Response4Schema)).or(Response5Schema)).or(
                  Response6Schema,
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(type(Response1Schema).or(Response2Schema)) },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get File from URI',
      tags: ['File APIs'],
    }),
    validator('param', type({ uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/files/',
    describeRoute({
      description:
        'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
      operationId: 'Get List of Self Uploaded Documents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  directory: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  items: type(
                    type(
                      type({
                        date: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        description: 'string',
                        id: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        issuer: 'string',
                        mime: 'string',
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        parent: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        size: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        type: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        uri: 'string',
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get List of Self Uploaded Documents',
      tags: ['File APIs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/files/issued',
    describeRoute({
      description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
      operationId: 'Get List of issued Documents Version1 id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    issuerid: type('string').describe(
                      'Unique DigiLocker issuer id as mentioned in the URI.',
                    ),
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
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type(ResponseSixSchema).or(ResponseSevenSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Issued Documents',
      tags: ['File APIs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/files/:id',
    describeRoute({
      description:
        'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
      operationId: 'Get List of Self Uploaded Documents id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    type: type('string').describe(
                      'String dir for folder and string file for file.',
                    ),
                    uri: type('string').describe(
                      'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
                    ),
                  }),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get List of Self Uploaded Documents',
      tags: ['File APIs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/doctype',
    describeRoute({
      description:
        'Returns a list of documents/certificates issued by an issuer organization registered with DigiLocker.',
      operationId: 'Get List of Documents Provided by an Issuer id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocTypeResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('invalid_parameter'),
                  'error_description?': type('unknown').describe(
                    'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  The orgid parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                  ),
                }),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('unexpected_error'),
                  'error_description?': type('unknown').describe('Internal server error'),
                }),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Get List of Documents Provided by an Issuer',
      tags: ['DigiLocker Meta APIs'],
    }),
    validator('form', DocTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/issuers',
    describeRoute({
      description: 'Returns the list of issuers registered with DigiLocker.',
      operationId: 'Get List of Issuers id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('unexpected_error'),
                  'error_description?': type('unknown').describe('Internal server error'),
                }),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Get List of Issuers',
      tags: ['DigiLocker Meta APIs'],
    }),
    validator('form', IssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/parameters',
    describeRoute({
      description:
        'Returns a list of parameters required to search a document/certificate of an issuer organization registered with DigiLocker. These parameters are used to pull a document from issuer’s repository using Pull Document API mentioned in subsequent section.',
      operationId: 'Get Search Parameters for a Document id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchParametersResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('invalid_parameter'),
                  'error_description?': type('unknown').describe(
                    'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  The orgid parameter is missing or invalid  The doctype parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                  ),
                }),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('unexpected_error'),
                  'error_description?': type('unknown').describe('Internal server error'),
                }),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Get Search Parameters for a Document',
      tags: ['DigiLocker Meta APIs'],
    }),
    validator('form', SearchParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/pulldocument',
    describeRoute({
      description:
        'This API allows a client application to search a document/certificate from issuer’s repository using the parameters provided by a user. The searched document is saved in user’s issued document section of DigiLocker if the search is successful.',
      operationId: 'Pull Document id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'details?': type({ uri: 'string' }) })) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(type(Response13Schema).or(ResponseSixSchema)) },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('record_not_found'),
                  'error_description?': type('unknown').describe(
                    'No record found in issuer database for given criteria. Please check the details and try again. If problem persists, see the FAQ section for possible causes.',
                  ),
                }),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(type(type(Response14Schema).or(Response15Schema)).or(Response16Schema)).or(
                    Response17Schema,
                  ),
                ).or(Response18Schema),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Pull Document',
      tags: ['File APIs'],
    }),
    validator('form', PullDocumentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/revoke',
    describeRoute({
      description:
        'Client applications can revoke a previously obtained refresh or access token when it is no longer needed. This is done by making a request to the token revocation endpoint. DigiLocker will invalidate the specified token and, if applicable, other tokens based on the same authorisation grant. This API may be used to sign out a user from DigiLocker. This API will work for server based web applications, mobile application and limited input devices.',
      operationId: 'get token revocation id',
      responses: {
        '200': { description: 'successful operation' },
        '400': { description: 'The token is invalid' },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Revoke Token.',
      tags: ['Token Revocation API'],
    }),
    validator(
      'json',
      type({
        token: type('string').describe('The token that needs to be revoked.'),
        'token_type_hint?': type("'refresh_token' | 'access_token'").describe(
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    describeRoute({
      description:
        "This endpoint only applies to apps using the authorization code flow. An app calls this endpoint to acquire a bearer token once the user has authorized the app. Calls to /oauth2/1/token need to be authenticated using the app's key and secret. These can either be passed as application/x-www-form-urlencoded POST parameters (see parameters below) or via HTTP basic authentication. If basic authentication is used, the app key should be provided as the username, and the app secret should be provided as the password.",
      operationId: 'getaccesstoken id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccessResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Bad request' },
        '401': {
          description: 'If the access token is expired or has been revoked by DigiLocker user.',
        },
      },
      summary: 'Get Access Token',
      tags: ['Authorization'],
    }),
    validator(
      'json',
      type({
        'Get access token using authorization code?': AccessTokenSchema,
        'Get access token using device code and OTP?': DeviceAccessTokenSchema,
        'Get access token using refresh token?': RefreshTokenSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/user',
    describeRoute({
      description:
        'Client applications can call this API to get the DigiLocker Id, name, date of birth and gender of the account holder. An access token is required to call this API. The API will return the user details of the account with which the access token is linked. It is strongly recommended that the API can be called by client application only once after acquiring the access token. Since the user details do not change, the client application may store the values and use them when necessary than calling this API repeatedly.',
      operationId: 'Account Detail API id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    name: type('string').describe(
                      'The name of the user as registered with DigiLocker.',
                    ),
                    eaadhaar: 'unknown',
                  }),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get User Details',
      tags: ['Account Detail API'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/xml/:uri',
    describeRoute({
      description:
        'Returns the certificate data in machine readable XML format for a URI. This API can be used to only for issued documents. The XML data may not be available for all documents. If the XML data is available for a particular document, the mime parameter in Get List of Issued Documents API will contain application/xml. Please refer to Digital Locker XML Certificate Formats for more details of XML formats of various documents.',
      operationId: 'Get Certificate Data in XML Format from URI id',
      responses: {
        '200': {
          content: { 'application/xml': { schema: resolver(XMLFormatSchemaSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type(type(type(Response3Schema).or(Response4Schema)).or(Response5Schema)).or(
                  Response6Schema,
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(type(Response1Schema).or(Response2Schema)) },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Certificate Data in XML Format from URI',
      tags: ['File APIs'],
    }),
    validator('param', type({ uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/2/files/issued',
    describeRoute({
      description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
      operationId: 'Get List of issued Documents id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  items: type(
                    type(
                      type({
                        date: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        description: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        doctype: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        issuer: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        issuerid: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'mime?': type(type({})).array(),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        parent: 'string',
                        size: 'string',
                        type: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        uri: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  resource: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(type(ResponseSixSchema).or(ResponseSevenSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Issued Documents',
      tags: ['File APIs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/2/xml/eaadhaar',
    describeRoute({
      description: 'Returns e-Aadhaar data in XML format for the account.',
      operationId: 'Get e-Aadhaar Data in XML Format id',
      responses: {
        '200': {
          content: { 'application/xml': { schema: resolver(EaadharXamlSchemaSchema) } },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': 'string', 'error_description?': 'string' })),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': "'aadhaar_not_linked' | 'aadhaar_not_available'",
                  'error_description?':
                    "'Aadhaar is not linked to the account' | 'Aadhaar data is not available for this user. Please perform Aadhaar eKYC again.'",
                }),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type(type(type(Response3Schema).or(Response4Schema)).or(Response5Schema)).or(
                  Response6Schema,
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(type(Response1Schema).or(Response2Schema)) },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get e-Aadhaar Data in XML Format',
      tags: ['File APIs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
