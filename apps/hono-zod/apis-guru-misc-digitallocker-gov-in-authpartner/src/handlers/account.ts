import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    sValidator(
      'form',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/2/verify',
    sValidator(
      'form',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
