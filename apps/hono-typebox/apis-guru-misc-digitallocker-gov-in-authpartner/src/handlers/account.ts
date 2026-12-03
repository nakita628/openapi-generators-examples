import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    tbValidator(
      'form',
      Type.Object({
        action: Type.Optional(
          Type.String({
            description:
              'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
          }),
        ),
        clientid: Type.Optional(
          Type.String({
            description:
              'Provide the client id that was created during the application registration process on Partners Portal.',
          }),
        ),
        digilockerid: Type.Optional(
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
        docid: Type.Optional(
          Type.String({
            description:
              'A unique number of the document. This id will be unique within the document type issued by the issuer.',
          }),
        ),
        hmac: Type.Optional(
          Type.String({
            description:
              'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
          }),
        ),
        issuedate: Type.Optional(
          Type.String({ description: 'The issue date of the document in DDMMYYYY format.' }),
        ),
        ts: Type.Optional(
          Type.String({
            description:
              'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
          }),
        ),
        uri: Type.Optional(
          Type.String({ description: 'This is the unique identifier of the document.' }),
        ),
        validfrom: Type.Optional(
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
        validto: Type.Optional(
          Type.String({ description: 'The expiry date of the document in DDMMYYYY format.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/2/verify',
    tbValidator(
      'form',
      Type.Object({
        clientid: Type.Optional(
          Type.String({
            description:
              'Provide the client id that was created during the application registration process on Partners Portal.',
          }),
        ),
        hmac: Type.Optional(
          Type.String({
            description:
              'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
          }),
        ),
        mobile: Type.Optional(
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
        ts: Type.Optional(
          Type.String({
            description:
              'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
          }),
        ),
        uid: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
