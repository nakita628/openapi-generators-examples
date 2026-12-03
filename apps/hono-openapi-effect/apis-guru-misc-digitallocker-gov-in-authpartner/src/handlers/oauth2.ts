import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
              schema: resolver(Schema.toStandardSchemaV1(DeviceAuthorizationCodeResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_client_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The client_id parameter is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(Schema.Union([ResponseFiveSchema, ResponseSixSchema])),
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
    validator('json', Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileUploadResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Literals([
                        'path_missing',
                        'contenttype_missing',
                        'hmac_missing',
                        'filename_missing',
                        'hmac_mismatch',
                        'invalid_filename',
                        'invalid_filesize',
                        'invalid_filetype',
                        'invalid_path',
                        'file_data_missing',
                        'mimetype_mismatch',
                      ]),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Literals([
                        'Path parameter is missing',
                        'Content-Type parameter is missing',
                        'HMAC parameter is missing',
                        'Filename is missing in path parameter',
                        'HMAC does not match',
                        'Restricted characters are not allowed in file name',
                        'The file size exceeds maximum allowed file size of 10MB',
                        'The file type is not allowed',
                        'The destination folder does not exist',
                        'Missing file content in the request',
                        'The mimetype provided in Content-Type parameter does not match with the mimetype of the file',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'unexpected_error' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Internal server error' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          hmac: Schema.optionalKey(Schema.String),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['pdf binary content'] }),
                ),
              ),
            },
            'image/jpeg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['jpeg binary content'] }),
                ),
              ),
            },
            'image/jpg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['jpg binary content'] }),
                ),
              ),
            },
            'image/png': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['png binary content'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['uri_missing'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['URI parameter missing'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_uri'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['No file found for given URI'],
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Response3Schema,
                    Response4Schema,
                    Response5Schema,
                    Response6Schema,
                  ]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([Response1Schema, Response2Schema])),
              ),
            },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get File from URI',
      tags: ['File APIs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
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
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['The folder does not exist'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['unexpected_error'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Internal server error'] }),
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
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(Schema.Union([ResponseSixSchema, ResponseSevenSchema])),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    details: Schema.optionalKey(
                      Schema.Struct({
                        date: Schema.String.annotate({
                          description:
                            'This contains the date of file upload in case of self uploaded documents',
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
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['The folder does not exist'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['unexpected_error'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Internal server error'] }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocTypeResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'invalid_parameter' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_client_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The client_id parameter is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'unexpected_error' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'Internal server error' }),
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
    validator('form', Schema.toStandardSchemaV1(DocTypeSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IssuerResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_parameter'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_client_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The client_id parameter is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'unexpected_error' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'Internal server error' }),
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
    validator('form', Schema.toStandardSchemaV1(IssuerSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SearchParametersResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'invalid_parameter' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_client_id'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The client_id parameter is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'unexpected_error' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'Internal server error' }),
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
    validator('form', Schema.toStandardSchemaV1(SearchParametersSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    details: Schema.optionalKey(Schema.Struct({ uri: Schema.String })),
                  }),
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
                Schema.toStandardSchemaV1(Schema.Union([Response13Schema, ResponseSixSchema])),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'record_not_found' }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Unknown.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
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
    validator('form', Schema.toStandardSchemaV1(PullDocumentSchemaSchema)),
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
      Schema.toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Get access token using authorization code': Schema.optionalKey(AccessTokenSchema),
          'Get access token using device code and OTP': Schema.optionalKey(DeviceAccessTokenSchema),
          'Get access token using refresh token': Schema.optionalKey(RefreshTokenSchema),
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
                Schema.toStandardSchemaV1(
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
                      ).check(
                        Schema.makeFilter((input) => ['eaadhaar'].every((key) => key in input)),
                      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['unexpected_error'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Internal server error'] }),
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
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(XMLFormatSchemaSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['uri_missing'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['URI parameter missing'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_uri'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['No file found for given URI'],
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Response3Schema,
                    Response4Schema,
                    Response5Schema,
                    Response6Schema,
                  ]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([Response1Schema, Response2Schema])),
              ),
            },
          },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Certificate Data in XML Format from URI',
      tags: ['File APIs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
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
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid_token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(Schema.Union([ResponseSixSchema, ResponseSevenSchema])),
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
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EaadharXamlSchemaSchema)),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['invalid token'] }),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['The access token is invalid'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Literals(['aadhaar_not_linked', 'aadhaar_not_available']),
                    ),
                    error_description: Schema.optionalKey(
                      Schema.Literals([
                        'Aadhaar is not linked to the account',
                        'Aadhaar data is not available for this user. Please perform Aadhaar eKYC again.',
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Response3Schema,
                    Response4Schema,
                    Response5Schema,
                    Response6Schema,
                  ]),
                ),
              ),
            },
          },
          description: 'Internal Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([Response1Schema, Response2Schema])),
              ),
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
