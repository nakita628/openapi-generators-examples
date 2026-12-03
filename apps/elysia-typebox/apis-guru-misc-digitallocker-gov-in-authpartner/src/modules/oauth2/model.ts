import { t, type UnwrapSchema } from 'elysia'
import {
  AccessTokenSchema,
  DeviceAccessTokenSchema,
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
} from '../../components/schemas'

export const Oauth2Model = {
  GetAuthorizationCodeIdQuery: t.Object({
    client_id: t.Optional(t.String()),
    response_type: t.String(),
    redirect_uri: t.String(),
    state: t.String(),
    Code_challenge: t.Optional(
      t.String({ example: 'base64_url_encode_without_padding(sha256(code_verifier))' }),
    ),
    Code_challenge_method: t.Optional(t.String()),
    dl_flow: t.Optional(t.String()),
    Verified_mobile: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetAuthorizationCodeIdResponse200: t.Object(
    {
      details: t.Optional(
        t.Object({
          access_token: t.String(),
          expires_in: t.Integer({ maximum: 9007199254740991 }),
          scope: t.String(),
          token_type: t.String(),
        }),
      ),
    },
    { title: 'Sample' },
  ),
  GetDeviceCodeIdResponse400: t.Union([
    ResponseOneSchema,
    ResponseTwoSchema,
    ResponseThreeSchema,
    ResponseFourSchema,
  ]),
  GetDeviceCodeIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  GetDeviceCodeIdResponse500: t.Union([ResponseFiveSchema, ResponseSixSchema]),
  UploadFileToLockerIdHeaders: t.Object({
    path: t.Optional(t.String()),
    hmac: t.Optional(t.String()),
  }),
  UploadFileToLockerIdResponse400: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    error_description: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
  UploadFileToLockerIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  UploadFileToLockerIdResponse500: t.Object({
    error: t.Optional(t.String({ description: 'unexpected_error' })),
    error_description: t.Optional(t.String({ description: 'Internal server error' })),
  }),
  GetFileFromURIIdParams: t.Object({ uri: t.String() }),
  GetFileFromURIIdResponse400: t.Object({
    error: t.Optional(t.String({ example: 'uri_missing' })),
    error_description: t.Optional(t.String({ example: 'URI parameter missing' })),
  }),
  GetFileFromURIIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetFileFromURIIdResponse404: t.Object({
    error: t.Optional(t.String({ example: 'invalid_uri' })),
    error_description: t.Optional(t.String({ example: 'No file found for given URI' })),
  }),
  GetFileFromURIIdResponse500: t.Union([
    Response3Schema,
    Response4Schema,
    Response5Schema,
    Response6Schema,
  ]),
  GetFileFromURIIdResponse503: t.Union([Response1Schema, Response2Schema]),
  GetListOfSelfUploadedDocumentsResponse200: t.Object(
    {
      directory: t.String({ minLength: 1 }),
      items: t.Array(
        t.Object({
          date: t.String({ minLength: 1 }),
          description: t.String(),
          id: t.String({ minLength: 1, example: 189079894 }),
          issuer: t.String(),
          mime: t.String(),
          name: t.String({ minLength: 1 }),
          parent: t.String({ minLength: 1 }),
          size: t.String({ minLength: 1 }),
          type: t.String({ minLength: 1 }),
          uri: t.String(),
        }),
        { minItems: 1, uniqueItems: true },
      ),
    },
    { title: 'Sample' },
  ),
  GetListOfSelfUploadedDocumentsResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetListOfSelfUploadedDocumentsResponse404: t.Object({
    error: t.Optional(t.String({ example: 'invalid_id' })),
    error_description: t.Optional(t.String({ example: 'The folder does not exist' })),
  }),
  GetListOfSelfUploadedDocumentsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'unexpected_error' })),
    error_description: t.Optional(t.String({ example: 'Internal server error' })),
  }),
  GetListOfIssuedDocumentsVersion1IdResponse200: t.Object(
    {
      details: t.Optional(
        t.Object({
          date: t.String({
            example: '2015-05-12T15:50:38Z',
            description:
              'This contains the date on which the certificate was last modified in DigiLocker.',
          }),
          description: t.String({
            example: 'Class XII Marksheet',
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          }),
          doctype: t.String({
            example: 'HSCER',
            description: 'A 5 character unique document type provided by DigiLocker.',
          }),
          issuer: t.String({ example: 'CBSE', description: 'The name of the issuer.' }),
          issuerid: t.String({
            example: 'in.gov.cbse',
            description: 'Unique DigiLocker issuer id as mentioned in the URI.',
          }),
          mime: t.String({
            example: 'application/pdf',
            description:
              'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
          }),
          name: t.String({
            example: 'Class XII Marksheet',
            description: 'The name of the certificate.',
          }),
          parent: t.String({ example: ' ', description: 'This will be blank.' }),
          size: t.String({ example: ' ', description: 'This will be blank.' }),
          type: t.String({ example: 'file', description: 'String file.' }),
          uri: t.String({
            example: 'in.gov.cbse-HSCER-201412345678',
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
          }),
        }),
      ),
    },
    { title: 'Sample' },
  ),
  GetListOfIssuedDocumentsVersion1IdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetListOfIssuedDocumentsVersion1IdResponse500: t.Union([ResponseSixSchema, ResponseSevenSchema]),
  GetListOfSelfUploadedDocumentsIdParams: t.Object({ id: t.String() }),
  GetListOfSelfUploadedDocumentsIdResponse200: t.Object(
    {
      details: t.Optional(
        t.Object({
          date: t.String({
            example: '2015-05-12T15:50:38Z',
            description: 'This contains the date of file upload in case of self uploaded documents',
          }),
          description: t.String({
            example: '',
            description:
              'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          }),
          id: t.Integer({
            maximum: 9007199254740991,
            example: '5678',
            description: 'The id if this item is a folder.',
          }),
          issuer: t.String({
            example: '',
            description:
              'The name of the issuer. This is blank in case of uploaded documents and folders.',
          }),
          mime: t.String({
            example: '',
            description:
              'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
          }),
          name: t.String({
            example: 'My Documents',
            description: 'The name of the file or folder.',
          }),
          parent: t.String({ example: '1234', description: 'The id of the parent folder.' }),
          size: t.String({ example: '366481', description: 'Size of file or folder.' }),
          type: t.String({
            example: 'dir',
            description: 'String dir for folder and string file for file.',
          }),
          uri: t.String({
            example: '',
            description:
              'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
          }),
        }),
      ),
    },
    { title: 'Sample' },
  ),
  GetListOfSelfUploadedDocumentsIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetListOfSelfUploadedDocumentsIdResponse404: t.Object({
    error: t.Optional(t.String({ example: 'invalid_id' })),
    error_description: t.Optional(t.String({ example: 'The folder does not exist' })),
  }),
  GetListOfSelfUploadedDocumentsIdResponse500: t.Object({
    error: t.Optional(t.String({ example: 'unexpected_error' })),
    error_description: t.Optional(t.String({ example: 'Internal server error' })),
  }),
  GetListOfDocumentsProvidedByAnIssuerIdBody: t.Object({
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
  }),
  GetListOfDocumentsProvidedByAnIssuerIdResponse400: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  GetListOfDocumentsProvidedByAnIssuerIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  GetListOfDocumentsProvidedByAnIssuerIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  GetListOfIssuersIdBody: t.Object({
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
  }),
  GetListOfIssuersIdResponse400: t.Object({
    error: t.Optional(t.String({ example: 'invalid_parameter' })),
    error_description: t.Optional(
      t.String({
        example:
          'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
      }),
    ),
  }),
  GetListOfIssuersIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  GetListOfIssuersIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  GetSearchParametersForADocumentIdBody: t.Object({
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
  }),
  GetSearchParametersForADocumentIdResponse400: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  GetSearchParametersForADocumentIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_client_id' })),
    error_description: t.Optional(t.String({ example: 'The client_id parameter is invalid' })),
  }),
  GetSearchParametersForADocumentIdResponse500: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  PullDocumentIdBody: t.Object({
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
  }),
  PullDocumentIdResponse200: t.Object(
    { details: t.Optional(t.Object({ uri: t.String() })) },
    { title: 'Sample' },
  ),
  PullDocumentIdResponse400: t.Union([Response13Schema, ResponseSixSchema]),
  PullDocumentIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  PullDocumentIdResponse404: t.Object({
    error: t.Optional(t.Unknown()),
    error_description: t.Optional(t.Unknown()),
  }),
  PullDocumentIdResponse500: t.Union([
    Response14Schema,
    Response15Schema,
    Response16Schema,
    Response17Schema,
    Response18Schema,
  ]),
  getTokenRevocationIdBody: t.Object({
    token: t.String({ description: 'The token that needs to be revoked.' }),
    token_type_hint: t.Optional(
      t.UnionEnum(['refresh_token', 'access_token'], {
        description:
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        default: undefined,
      }),
    ),
  }),
  getaccesstokenIdBody: t.Object({
    'Get access token using authorization code': t.Optional(AccessTokenSchema),
    'Get access token using device code and OTP': t.Optional(DeviceAccessTokenSchema),
    'Get access token using refresh token': t.Optional(RefreshTokenSchema),
  }),
  AccountDetailAPIIdResponse200: t.Object(
    {
      details: t.Optional(
        t.Object({
          digilockerid: t.String({
            example: '123e4567-e89b-12d3-a456-426655440000',
            description: 'A unique 36 character DigiLocker Id of the user account.',
          }),
          dob: t.String({
            example: '31121970',
            description:
              'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
          }),
          eaadhar: t.Optional(
            t.UnionEnum(['Y', 'N'], {
              description:
                'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
              default: undefined,
            }),
          ),
          gender: t.UnionEnum(['M', 'F', 'T'], {
            description:
              'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
            default: undefined,
          }),
          name: t.String({
            example: 'Sunil Kumar',
            description: 'The name of the user as registered with DigiLocker.',
          }),
        }),
      ),
    },
    { title: 'Sample' },
  ),
  AccountDetailAPIIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  AccountDetailAPIIdResponse500: t.Object({
    error: t.Optional(t.String({ example: 'unexpected_error' })),
    error_description: t.Optional(t.String({ example: 'Internal server error' })),
  }),
  GetCertificateDataInXMLFormatFromURIIdParams: t.Object({ uri: t.String() }),
  GetCertificateDataInXMLFormatFromURIIdResponse400: t.Object({
    error: t.Optional(t.String({ example: 'uri_missing' })),
    error_description: t.Optional(t.String({ example: 'URI parameter missing' })),
  }),
  GetCertificateDataInXMLFormatFromURIIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetCertificateDataInXMLFormatFromURIIdResponse404: t.Object({
    error: t.Optional(t.String({ example: 'invalid_uri' })),
    error_description: t.Optional(t.String({ example: 'No file found for given URI' })),
  }),
  GetCertificateDataInXMLFormatFromURIIdResponse500: t.Union([
    Response3Schema,
    Response4Schema,
    Response5Schema,
    Response6Schema,
  ]),
  GetCertificateDataInXMLFormatFromURIIdResponse503: t.Union([Response1Schema, Response2Schema]),
  GetListOfIssuedDocumentsIdResponse200: t.Object({
    items: t.Array(
      t.Object({
        date: t.String({ minLength: 1 }),
        description: t.String({ minLength: 1 }),
        doctype: t.String({ minLength: 1 }),
        issuer: t.String({ minLength: 1 }),
        issuerid: t.String({ minLength: 1 }),
        mime: t.Optional(t.Array(t.Object({}))),
        name: t.String({ minLength: 1 }),
        parent: t.String(),
        size: t.String(),
        type: t.String({ minLength: 1 }),
        uri: t.String({ minLength: 1 }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    resource: t.String({ minLength: 1 }),
  }),
  GetListOfIssuedDocumentsIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid_token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetListOfIssuedDocumentsIdResponse500: t.Union([ResponseSixSchema, ResponseSevenSchema]),
  GetEAadhaarDataInXMLFormatIdResponse401: t.Object({
    error: t.Optional(t.String({ example: 'invalid token' })),
    error_description: t.Optional(t.String({ example: 'The access token is invalid' })),
  }),
  GetEAadhaarDataInXMLFormatIdResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(['aadhaar_not_linked', 'aadhaar_not_available'], { default: undefined }),
    ),
    error_description: t.Optional(
      t.UnionEnum(
        [
          'Aadhaar is not linked to the account',
          'Aadhaar data is not available for this user. Please perform Aadhaar eKYC again.',
        ],
        { default: undefined },
      ),
    ),
  }),
  GetEAadhaarDataInXMLFormatIdResponse500: t.Union([
    Response3Schema,
    Response4Schema,
    Response5Schema,
    Response6Schema,
  ]),
  GetEAadhaarDataInXMLFormatIdResponse503: t.Union([Response1Schema, Response2Schema]),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
