import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    details: Type.Optional(
                      Type.Object({
                        access_token: Type.String(),
                        expires_in: Type.Integer(),
                        scope: Type.String(),
                        token_type: Type.String(),
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.Optional(Type.String()),
          response_type: Type.String(),
          redirect_uri: Type.String(),
          state: Type.String(),
          Code_challenge: Type.Optional(
            Type.Object(
              {
                parameter: Type.Optional(
                  Type.Union([Type.Literal('Base64URL'), Type.Literal('SHA256')]),
                ),
              },
              { examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] },
            ),
          ),
          Code_challenge_method: Type.Optional(
            Type.Object({ parameter: Type.Optional(Type.Literal('S256')) }),
          ),
          dl_flow: Type.Optional(Type.String()),
          Verified_mobile: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceAuthorizationCodeResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ResponseOneSchema,
                    ResponseTwoSchema,
                    ResponseThreeSchema,
                    ResponseFourSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_client_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The client_id parameter is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The client_id parameter is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([ResponseFiveSchema, ResponseSixSchema])),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ oauthsecurity: [] }],
      summary: 'Get Device Code',
      tags: ['Authorization API'],
    }),
    validator('json', toStandardSchemaV1(DeviceAuthorizationCodeSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileUploadResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Union([
                        Type.Literal('path_missing'),
                        Type.Literal('contenttype_missing'),
                        Type.Literal('hmac_missing'),
                        Type.Literal('filename_missing'),
                        Type.Literal('hmac_mismatch'),
                        Type.Literal('invalid_filename'),
                        Type.Literal('invalid_filesize'),
                        Type.Literal('invalid_filetype'),
                        Type.Literal('invalid_path'),
                        Type.Literal('file_data_missing'),
                        Type.Literal('mimetype_mismatch'),
                      ]),
                    ),
                    error_description: Type.Optional(
                      Type.Union([
                        Type.Literal('Path parameter is missing'),
                        Type.Literal('Content-Type parameter is missing'),
                        Type.Literal('HMAC parameter is missing'),
                        Type.Literal('Filename is missing in path parameter'),
                        Type.Literal('HMAC does not match'),
                        Type.Literal('Restricted characters are not allowed in file name'),
                        Type.Literal('The file size exceeds maximum allowed file size of 10MB'),
                        Type.Literal('The file type is not allowed'),
                        Type.Literal('The destination folder does not exist'),
                        Type.Literal('Missing file content in the request'),
                        Type.Literal(
                          'The mimetype provided in Content-Type parameter does not match with the mimetype of the file',
                        ),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ description: 'unexpected_error' })),
                    error_description: Type.Optional(
                      Type.String({ description: 'Internal server error' }),
                    ),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ path: Type.Optional(Type.String()), hmac: Type.Optional(Type.String()) }),
      ),
    ),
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
            'application/pdf': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['pdf binary content'] })),
              ),
            },
            'image/jpeg': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['jpeg binary content'] })),
              ),
            },
            'image/jpg': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['jpg binary content'] })),
              ),
            },
            'image/png': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['png binary content'] })),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['uri_missing'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['URI parameter missing'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_uri'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['No file found for given URI'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Response3Schema, Response4Schema, Response5Schema, Response6Schema]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([Response1Schema, Response2Schema]))),
            },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get File from URI',
      tags: ['File APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uri: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    directory: Type.String({ minLength: 1 }),
                    items: Type.Array(
                      Type.Object({
                        date: Type.String({ minLength: 1 }),
                        description: Type.String(),
                        id: Type.String({ minLength: 1, examples: [189079894] }),
                        issuer: Type.String(),
                        mime: Type.String(),
                        name: Type.String({ minLength: 1 }),
                        parent: Type.String({ minLength: 1 }),
                        size: Type.String({ minLength: 1 }),
                        type: Type.String({ minLength: 1 }),
                        uri: Type.String(),
                      }),
                      { minItems: 1, uniqueItems: true },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The folder does not exist'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['unexpected_error'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['Internal server error'] }),
                    ),
                  }),
                ),
              ),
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
                toStandardSchemaV1(
                  Type.Object({
                    details: Type.Optional(
                      Type.Object({
                        date: Type.String({
                          description:
                            'This contains the date on which the certificate was last modified in DigiLocker.',
                          examples: ['2015-05-12T15:50:38Z'],
                        }),
                        description: Type.String({
                          description:
                            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
                          examples: ['Class XII Marksheet'],
                        }),
                        doctype: Type.String({
                          description: 'A 5 character unique document type provided by DigiLocker.',
                          examples: ['HSCER'],
                        }),
                        issuer: Type.String({
                          description: 'The name of the issuer.',
                          examples: ['CBSE'],
                        }),
                        issuerid: Type.String({
                          description: 'Unique DigiLocker issuer id as mentioned in the URI.',
                          examples: ['in.gov.cbse'],
                        }),
                        mime: Type.String({
                          description:
                            'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
                          examples: ['application/pdf'],
                        }),
                        name: Type.String({
                          description: 'The name of the certificate.',
                          examples: ['Class XII Marksheet'],
                        }),
                        parent: Type.String({
                          description: 'This will be blank.',
                          examples: [' '],
                        }),
                        size: Type.String({ description: 'This will be blank.', examples: [' '] }),
                        type: Type.String({ description: 'String file.', examples: ['file'] }),
                        uri: Type.String({
                          description:
                            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
                          examples: ['in.gov.cbse-HSCER-201412345678'],
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([ResponseSixSchema, ResponseSevenSchema])),
              ),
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
                toStandardSchemaV1(
                  Type.Object({
                    details: Type.Optional(
                      Type.Object({
                        date: Type.String({
                          description:
                            'This contains the date of file upload in case of self uploaded documents',
                          examples: ['2015-05-12T15:50:38Z'],
                        }),
                        description: Type.String({
                          description:
                            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
                          examples: [''],
                        }),
                        id: Type.Integer({
                          description: 'The id if this item is a folder.',
                          examples: ['5678'],
                        }),
                        issuer: Type.String({
                          description:
                            'The name of the issuer. This is blank in case of uploaded documents and folders.',
                          examples: [''],
                        }),
                        mime: Type.String({
                          description:
                            'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
                          examples: [''],
                        }),
                        name: Type.String({
                          description: 'The name of the file or folder.',
                          examples: ['My Documents'],
                        }),
                        parent: Type.String({
                          description: 'The id of the parent folder.',
                          examples: ['1234'],
                        }),
                        size: Type.String({
                          description: 'Size of file or folder.',
                          examples: ['366481'],
                        }),
                        type: Type.String({
                          description: 'String dir for folder and string file for file.',
                          examples: ['dir'],
                        }),
                        uri: Type.String({
                          description:
                            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
                          examples: [''],
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The folder does not exist'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['unexpected_error'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['Internal server error'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get List of Self Uploaded Documents',
      tags: ['File APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocTypeResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'invalid_parameter' })),
                    error_description: Type.Optional(
                      Type.Any({
                        description:
                          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  The orgid parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_client_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The client_id parameter is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'unexpected_error' })),
                    error_description: Type.Optional(
                      Type.Any({ description: 'Internal server error' }),
                    ),
                  }),
                ),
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
    validator('form', toStandardSchemaV1(DocTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/issuers',
    describeRoute({
      description: 'Returns the list of issuers registered with DigiLocker.',
      operationId: 'Get List of Issuers id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssuerResponseSchema)) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_parameter'] })),
                    error_description: Type.Optional(
                      Type.String({
                        examples: [
                          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_client_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The client_id parameter is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'unexpected_error' })),
                    error_description: Type.Optional(
                      Type.Any({ description: 'Internal server error' }),
                    ),
                  }),
                ),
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
    validator('form', toStandardSchemaV1(IssuerSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchParametersResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'invalid_parameter' })),
                    error_description: Type.Optional(
                      Type.Any({
                        description:
                          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  The orgid parameter is missing or invalid  The doctype parameter is missing or invalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_client_id'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The client_id parameter is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'unexpected_error' })),
                    error_description: Type.Optional(
                      Type.Any({ description: 'Internal server error' }),
                    ),
                  }),
                ),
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
    validator('form', toStandardSchemaV1(SearchParametersSchema)),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ details: Type.Optional(Type.Object({ uri: Type.String() })) }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Response13Schema, ResponseSixSchema])),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Any({ description: 'record_not_found' })),
                    error_description: Type.Optional(
                      Type.Any({
                        description:
                          'No record found in issuer database for given criteria. Please check the details and try again. If problem persists, see the FAQ section for possible causes.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Response14Schema,
                    Response15Schema,
                    Response16Schema,
                    Response17Schema,
                    Response18Schema,
                  ]),
                ),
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
    validator('form', toStandardSchemaV1(PullDocumentSchemaSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String({ description: 'The token that needs to be revoked.' }),
          token_type_hint: Type.Optional(
            Type.Union([Type.Literal('refresh_token'), Type.Literal('access_token')], {
              description:
                'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          'Get access token using authorization code': Type.Optional(AccessTokenSchema),
          'Get access token using device code and OTP': Type.Optional(DeviceAccessTokenSchema),
          'Get access token using refresh token': Type.Optional(RefreshTokenSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    details: Type.Optional(
                      Type.Object({
                        digilockerid: Type.String({
                          description: 'A unique 36 character DigiLocker Id of the user account.',
                          examples: ['123e4567-e89b-12d3-a456-426655440000'],
                        }),
                        dob: Type.String({
                          description:
                            'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
                          examples: ['31121970'],
                        }),
                        eaadhar: Type.Optional(
                          Type.Union([Type.Literal('Y'), Type.Literal('N')], {
                            description:
                              'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
                          }),
                        ),
                        gender: Type.Union(
                          [Type.Literal('M'), Type.Literal('F'), Type.Literal('T')],
                          {
                            description:
                              'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
                          },
                        ),
                        name: Type.String({
                          description: 'The name of the user as registered with DigiLocker.',
                          examples: ['Sunil Kumar'],
                        }),
                        eaadhaar: Type.Unknown(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['unexpected_error'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['Internal server error'] }),
                    ),
                  }),
                ),
              ),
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
          content: {
            'application/xml': { schema: resolver(toStandardSchemaV1(XMLFormatSchemaSchema)) },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['uri_missing'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['URI parameter missing'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_uri'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['No file found for given URI'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Response3Schema, Response4Schema, Response5Schema, Response6Schema]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([Response1Schema, Response2Schema]))),
            },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Certificate Data in XML Format from URI',
      tags: ['File APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uri: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object({
                        date: Type.String({ minLength: 1 }),
                        description: Type.String({ minLength: 1 }),
                        doctype: Type.String({ minLength: 1 }),
                        issuer: Type.String({ minLength: 1 }),
                        issuerid: Type.String({ minLength: 1 }),
                        mime: Type.Optional(Type.Array(Type.Object({}))),
                        name: Type.String({ minLength: 1 }),
                        parent: Type.String(),
                        size: Type.String(),
                        type: Type.String({ minLength: 1 }),
                        uri: Type.String({ minLength: 1 }),
                      }),
                      { minItems: 1, uniqueItems: true },
                    ),
                    resource: Type.String({ minLength: 1 }),
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid_token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([ResponseSixSchema, ResponseSevenSchema])),
              ),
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
          content: {
            'application/xml': { schema: resolver(toStandardSchemaV1(EaadharXamlSchemaSchema)) },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['invalid token'] })),
                    error_description: Type.Optional(
                      Type.String({ examples: ['The access token is invalid'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Union([
                        Type.Literal('aadhaar_not_linked'),
                        Type.Literal('aadhaar_not_available'),
                      ]),
                    ),
                    error_description: Type.Optional(
                      Type.Union([
                        Type.Literal('Aadhaar is not linked to the account'),
                        Type.Literal(
                          'Aadhaar data is not available for this user. Please perform Aadhaar eKYC again.',
                        ),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Response3Schema, Response4Schema, Response5Schema, Response6Schema]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([Response1Schema, Response2Schema]))),
            },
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
