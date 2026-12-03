import { Elysia, t } from 'elysia'
import {
  AccessResponseSchema,
  AccessTokenSchema,
  DeviceAccessTokenSchema,
  DeviceAuthorizationCodeSchema,
  DeviceAuthorizationCodeResponseSchema,
  DocTypeResponseSchema,
  FileUploadSchema,
  FileUploadResponseSchema,
  IssuerResponseSchema,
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
  SearchParametersResponseSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    AccessResponse: AccessResponseSchema,
    AccessToken: AccessTokenSchema,
    DeviceAccessToken: DeviceAccessTokenSchema,
    DeviceAuthorizationCode: DeviceAuthorizationCodeSchema,
    DeviceAuthorizationCodeResponse: DeviceAuthorizationCodeResponseSchema,
    DocTypeResponse: DocTypeResponseSchema,
    FileUpload: FileUploadSchema,
    FileUploadResponse: FileUploadResponseSchema,
    IssuerResponse: IssuerResponseSchema,
    RefreshToken: RefreshTokenSchema,
    Response1: Response1Schema,
    Response13: Response13Schema,
    Response14: Response14Schema,
    Response15: Response15Schema,
    Response16: Response16Schema,
    Response17: Response17Schema,
    Response18: Response18Schema,
    Response2: Response2Schema,
    Response3: Response3Schema,
    Response4: Response4Schema,
    Response5: Response5Schema,
    Response6: Response6Schema,
    ResponseFive: ResponseFiveSchema,
    ResponseFour: ResponseFourSchema,
    ResponseOne: ResponseOneSchema,
    ResponseSeven: ResponseSevenSchema,
    ResponseSix: ResponseSixSchema,
    ResponseThree: ResponseThreeSchema,
    ResponseTwo: ResponseTwoSchema,
    SearchParametersResponse: SearchParametersResponseSchema,
  })
  .get('/oauth2/1/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.GetAuthorizationCodeIdQuery,
    response: { 200: Oauth2Model.GetAuthorizationCodeIdResponse200, 400: t.Void() },
    detail: {
      tags: ['Authorization'],
      summary: 'Get Authorization Code',
      description:
        "Call to this API starts authorization flow using OAuth 2.0 protocol. This isn't an API call—it's a DigiLocker web page that lets the user sign in to DigiLocker and authorize your application to access user’s data. After the user decides whether or not to authorize your app, they will be redirected to the redirect link provided by your application.",
      operationId: 'Get Authorization Code id',
      security: [{ oauthAuthorizeCode: [] }],
    },
  })
  .post('/oauth2/1/code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceAuthorizationCode',
    response: {
      200: 'DeviceAuthorizationCodeResponse',
      400: Oauth2Model.GetDeviceCodeIdResponse400,
      401: Oauth2Model.GetDeviceCodeIdResponse401,
      500: Oauth2Model.GetDeviceCodeIdResponse500,
    },
    detail: {
      tags: ['Authorization API'],
      summary: 'Get Device Code',
      description:
        'The client device calls the DigiLocker API to get the device code by providing the client_id issued to the device OEM and either the username or the mobile number of the user. DigiLocker responds with a device code and then sends an OTP on the mobile number and email address associated with the user’s account. The masked mobile number and email address is also sent in response. The device should use these values to notify the users about the mobile and email address on which the OTP has been sent.',
      operationId: 'Get Device Code id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/oauth2/1/file/upload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: Oauth2Model.UploadFileToLockerIdHeaders,
    body: 'FileUpload',
    response: {
      200: 'FileUploadResponse',
      400: Oauth2Model.UploadFileToLockerIdResponse400,
      401: Oauth2Model.UploadFileToLockerIdResponse401,
      500: Oauth2Model.UploadFileToLockerIdResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Upload file to locker',
      description:
        'This API can be used to save/upload a file to uploaded documents in DigiLocker. The allowed file types are JPG, JPEG, PNG and PDF. The file size must not exceed 10MB.',
      operationId: 'Upload File to Locker id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/1/file/:uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.GetFileFromURIIdParams,
    response: {
      200: t.Void(),
      400: Oauth2Model.GetFileFromURIIdResponse400,
      401: Oauth2Model.GetFileFromURIIdResponse401,
      404: Oauth2Model.GetFileFromURIIdResponse404,
      500: Oauth2Model.GetFileFromURIIdResponse500,
      503: Oauth2Model.GetFileFromURIIdResponse503,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Get File from URI',
      description:
        'Returns a file from URI. This API can be used to fetch both issued document and uploaded document.',
      operationId: 'Get File from URI id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/1/files', () => { throw new Error('Not implemented') }, {
    response: {
      200: Oauth2Model.GetListOfSelfUploadedDocumentsResponse200,
      401: Oauth2Model.GetListOfSelfUploadedDocumentsResponse401,
      404: Oauth2Model.GetListOfSelfUploadedDocumentsResponse404,
      500: Oauth2Model.GetListOfSelfUploadedDocumentsResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Get List of Self Uploaded Documents',
      description:
        'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
      operationId: 'Get List of Self Uploaded Documents',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/1/files/issued', () => { throw new Error('Not implemented') }, {
    response: {
      200: Oauth2Model.GetListOfIssuedDocumentsVersion1IdResponse200,
      401: Oauth2Model.GetListOfIssuedDocumentsVersion1IdResponse401,
      500: Oauth2Model.GetListOfIssuedDocumentsVersion1IdResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Issued Documents',
      description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
      operationId: 'Get List of issued Documents Version1 id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/1/files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.GetListOfSelfUploadedDocumentsIdParams,
    response: {
      200: Oauth2Model.GetListOfSelfUploadedDocumentsIdResponse200,
      401: Oauth2Model.GetListOfSelfUploadedDocumentsIdResponse401,
      404: Oauth2Model.GetListOfSelfUploadedDocumentsIdResponse404,
      500: Oauth2Model.GetListOfSelfUploadedDocumentsIdResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Get List of Self Uploaded Documents',
      description:
        'Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.',
      operationId: 'Get List of Self Uploaded Documents id',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/oauth2/1/pull/doctype', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.GetListOfDocumentsProvidedByAnIssuerIdBody,
    response: {
      200: 'DocTypeResponse',
      400: Oauth2Model.GetListOfDocumentsProvidedByAnIssuerIdResponse400,
      401: Oauth2Model.GetListOfDocumentsProvidedByAnIssuerIdResponse401,
      500: Oauth2Model.GetListOfDocumentsProvidedByAnIssuerIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Get List of Documents Provided by an Issuer',
      description:
        'Returns a list of documents/certificates issued by an issuer organization registered with DigiLocker.',
      operationId: 'Get List of Documents Provided by an Issuer id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/oauth2/1/pull/issuers', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.GetListOfIssuersIdBody,
    response: {
      200: 'IssuerResponse',
      400: Oauth2Model.GetListOfIssuersIdResponse400,
      401: Oauth2Model.GetListOfIssuersIdResponse401,
      500: Oauth2Model.GetListOfIssuersIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Get List of Issuers',
      description: 'Returns the list of issuers registered with DigiLocker.',
      operationId: 'Get List of Issuers id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/oauth2/1/pull/parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.GetSearchParametersForADocumentIdBody,
    response: {
      200: 'SearchParametersResponse',
      400: Oauth2Model.GetSearchParametersForADocumentIdResponse400,
      401: Oauth2Model.GetSearchParametersForADocumentIdResponse401,
      500: Oauth2Model.GetSearchParametersForADocumentIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Get Search Parameters for a Document',
      description:
        'Returns a list of parameters required to search a document/certificate of an issuer organization registered with DigiLocker. These parameters are used to pull a document from issuer’s repository using Pull Document API mentioned in subsequent section.',
      operationId: 'Get Search Parameters for a Document id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/oauth2/1/pull/pulldocument', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.PullDocumentIdBody,
    response: {
      200: Oauth2Model.PullDocumentIdResponse200,
      400: Oauth2Model.PullDocumentIdResponse400,
      401: Oauth2Model.PullDocumentIdResponse401,
      404: Oauth2Model.PullDocumentIdResponse404,
      500: Oauth2Model.PullDocumentIdResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Pull Document',
      description:
        'This API allows a client application to search a document/certificate from issuer’s repository using the parameters provided by a user. The searched document is saved in user’s issued document section of DigiLocker if the search is successful.',
      operationId: 'Pull Document id',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/oauth2/1/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.getTokenRevocationIdBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Token Revocation API'],
      summary: 'Revoke Token.',
      description:
        'Client applications can revoke a previously obtained refresh or access token when it is no longer needed. This is done by making a request to the token revocation endpoint. DigiLocker will invalidate the specified token and, if applicable, other tokens based on the same authorisation grant. This API may be used to sign out a user from DigiLocker. This API will work for server based web applications, mobile application and limited input devices.',
      operationId: 'get token revocation id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/oauth2/1/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.getaccesstokenIdBody,
    response: { 200: 'AccessResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Authorization'],
      summary: 'Get Access Token',
      description:
        "This endpoint only applies to apps using the authorization code flow. An app calls this endpoint to acquire a bearer token once the user has authorized the app. Calls to /oauth2/1/token need to be authenticated using the app's key and secret. These can either be passed as application/x-www-form-urlencoded POST parameters (see parameters below) or via HTTP basic authentication. If basic authentication is used, the app key should be provided as the username, and the app secret should be provided as the password.",
      operationId: 'getaccesstoken id',
    },
  })
  .get('/oauth2/1/user', () => { throw new Error('Not implemented') }, {
    response: {
      200: Oauth2Model.AccountDetailAPIIdResponse200,
      401: Oauth2Model.AccountDetailAPIIdResponse401,
      500: Oauth2Model.AccountDetailAPIIdResponse500,
    },
    detail: {
      tags: ['Account Detail API'],
      summary: 'Get User Details',
      description:
        'Client applications can call this API to get the DigiLocker Id, name, date of birth and gender of the account holder. An access token is required to call this API. The API will return the user details of the account with which the access token is linked. It is strongly recommended that the API can be called by client application only once after acquiring the access token. Since the user details do not change, the client application may store the values and use them when necessary than calling this API repeatedly.',
      operationId: 'Account Detail API id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/1/xml/:uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdParams,
    response: {
      200: t.Void(),
      400: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdResponse400,
      401: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdResponse401,
      404: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdResponse404,
      500: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdResponse500,
      503: Oauth2Model.GetCertificateDataInXMLFormatFromURIIdResponse503,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Get Certificate Data in XML Format from URI',
      description:
        'Returns the certificate data in machine readable XML format for a URI. This API can be used to only for issued documents. The XML data may not be available for all documents. If the XML data is available for a particular document, the mime parameter in Get List of Issued Documents API will contain application/xml. Please refer to Digital Locker XML Certificate Formats for more details of XML formats of various documents.',
      operationId: 'Get Certificate Data in XML Format from URI id',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/oauth2/2/files/issued', () => { throw new Error('Not implemented') }, {
    response: {
      200: Oauth2Model.GetListOfIssuedDocumentsIdResponse200,
      401: Oauth2Model.GetListOfIssuedDocumentsIdResponse401,
      500: Oauth2Model.GetListOfIssuedDocumentsIdResponse500,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Issued Documents',
      description: 'Returns the list of meta-data about issued documents in user’s DigiLocker.',
      operationId: 'Get List of issued Documents id',
    },
  })
  .get('/oauth2/2/xml/eaadhaar', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: Oauth2Model.GetEAadhaarDataInXMLFormatIdResponse401,
      404: Oauth2Model.GetEAadhaarDataInXMLFormatIdResponse404,
      500: Oauth2Model.GetEAadhaarDataInXMLFormatIdResponse500,
      503: Oauth2Model.GetEAadhaarDataInXMLFormatIdResponse503,
    },
    detail: {
      tags: ['File APIs'],
      summary: 'Get e-Aadhaar Data in XML Format',
      description: 'Returns e-Aadhaar data in XML format for the account.',
      operationId: 'Get e-Aadhaar Data in XML Format id',
      security: [{ bearerAuth: [] }],
    },
  })
