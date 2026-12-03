import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    sValidator(
      'form',
      v.partial(
        v.object({
          action: v.pipe(
            v.string(),
            v.description(
              'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
            ),
          ),
          clientid: v.pipe(
            v.string(),
            v.description(
              'Provide the client id that was created during the application registration process on Partners Portal.',
            ),
          ),
          digilockerid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
            ),
          ),
          docid: v.pipe(
            v.string(),
            v.description(
              'A unique number of the document. This id will be unique within the document type issued by the issuer.',
            ),
          ),
          hmac: v.pipe(
            v.file(),
            v.description(
              'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
            ),
          ),
          issuedate: v.pipe(
            v.string(),
            v.description('The issue date of the document in DDMMYYYY format.'),
          ),
          ts: v.pipe(
            v.string(),
            v.description(
              'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
            ),
          ),
          uri: v.pipe(v.string(), v.description('This is the unique identifier of the document.')),
          validfrom: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
            ),
          ),
          validto: v.pipe(
            v.string(),
            v.description('The expiry date of the document in DDMMYYYY format.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/2/verify',
    sValidator(
      'form',
      v.partial(
        v.object({
          clientid: v.pipe(
            v.string(),
            v.description(
              'Provide the client id that was created during the application registration process on Partners Portal.',
            ),
          ),
          hmac: v.pipe(
            v.file(),
            v.description(
              'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
            ),
          ),
          mobile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
            ),
          ),
          ts: v.pipe(
            v.string(),
            v.description(
              'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
            ),
          ),
          uid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
