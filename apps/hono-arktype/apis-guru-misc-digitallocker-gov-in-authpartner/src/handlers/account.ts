import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    sValidator(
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
    sValidator(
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
