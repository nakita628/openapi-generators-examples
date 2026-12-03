import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VerifyAccountResponseSchema } from '../components'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    describeRoute({
      description:
        'The API can use to push or delete a single URI into Digital Locker using DigiLocker Id acquired using Get User Details API. This API can be used to push the certificate details to Digital Locker as and when a certificate is generated in the issuer system. The issuing departments must register on DigiLocker as a registered Issuer and implement the requisite Issuer APIs as mentioned in Digital Locker Issuer API Specification document prior to pushing certificates using this API.',
      operationId: 'Push URI to Account id',
      responses: {
        '200': {
          content: { 'application/json': { schema: { title: 'Sample' } } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('string').describe('invalid_parameter'),
                  'error_description?': type('string').describe(
                    'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  URI parameter is missing or invalid  Doctype parameter is missing or invalid  Description parameter is missing or invalid  Docid parameter is missing or invalid  Issuedate parameter is missing orinvalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid   URI already exists in this account   URI already exists in another account',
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
              schema: resolver(
                type({
                  'error?': type('string').describe('invalid_client_id'),
                  'error_description?': type('string').describe(
                    'The client_id parameter is invalid',
                  ),
                }),
              ),
            },
          },
          description: 'Unauthorized error',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('string').describe('invalid_digilocker_id'),
                  'error_description?': type('string').describe(
                    'The digilockerid parameter is invalid',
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
      security: [{ oauthsecurity: [] }],
      summary: 'Push URI to Account',
      tags: ['DigiLocker Meta APIs'],
    }),
    validator(
      'form',
      type({
        'action?': type('string').describe(
          'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
        ),
        'clientid?': type('string').describe(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
        'digilockerid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
          ),
        'docid?': type('string').describe(
          'A unique number of the document. This id will be unique within the document type issued by the issuer.',
        ),
        'hmac?': type('File').describe(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
        'issuedate?': type('string').describe('The issue date of the document in DDMMYYYY format.'),
        'ts?': type('string').describe(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
        'uri?': type('string').describe('This is the unique identifier of the document.'),
        'validfrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
          ),
        'validto?': type('string').describe('The expiry date of the document in DDMMYYYY format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/2/verify',
    describeRoute({
      description:
        'This API can be used to verify whether a mobile number or Aadhaar number is already registered with DigiLocker.',
      operationId: 'Verify Account id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyAccountResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('unknown').describe('invalid_parameter'),
                  'error_description?': type('unknown').describe(
                    'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Either one of uid or mobile number is mandatory  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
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
              schema: resolver(
                type({
                  'error?': type('string').describe('invalid_client_id'),
                  'error_description?': type('string').describe(
                    'The client_id parameter is invalid',
                  ),
                }),
              ),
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
      summary: 'Verify Account',
      tags: ['DigiLocker Meta APIs'],
    }),
    validator(
      'form',
      type({
        'clientid?': type('string').describe(
          'Provide the client id that was created during the application registration process on Partners Portal.',
        ),
        'hmac?': type('File').describe(
          'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
        ),
        'mobile?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
          ),
        'ts?': type('string').describe(
          'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
        ),
        'uid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
