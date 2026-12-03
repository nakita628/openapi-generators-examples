import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const accountHandler = new Hono()
  .post(
    '/account/1/pushuri',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Action that needs to be taken for the Aadhaar number and URI combination. Possible values are A for adding a new URI, U for updating an already added URI details or D for deleting the URI.',
            }),
          ),
          clientid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide the client id that was created during the application registration process on Partners Portal.',
            }),
          ),
          digilockerid: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'This is the DigiLocker Id of the user that was acquired using Get User Details API.',
              }),
          ),
          docid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique number of the document. This id will be unique within the document type issued by the issuer.',
            }),
          ),
          hmac: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
            }),
          ),
          issuedate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The issue date of the document in DDMMYYYY format.',
            }),
          ),
          ts: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'This is the unique identifier of the document.',
            }),
          ),
          validfrom: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'The date from which the document is valid in DDMMYYYY format. This may be same as the issue date.',
              }),
          ),
          validto: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expiry date of the document in DDMMYYYY format.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide the client id that was created during the application registration process on Partners Portal.',
            }),
          ),
          hmac: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Provide SHA-256 encrypted value of the client secret, clientid and ts parameters above concatenated in this sequence (client secret, clientid, ts). The hmac parameter is used by DigiLocker to ensure the data integrity and authentication of the request. Use the Client Secret Key generated during the application registration process on Partners Portal as the client secret.',
            }),
          ),
          mobile: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'This is the mobile number of the user. DigiLocker will check whether an account exists for this mobile number. Either uid or mobile is required to verify whether an account exists.',
              }),
          ),
          ts: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
            }),
          ),
          uid: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'This is the Aadhaar number of the user. DigiLocker will check whether an account exists for this Aadhaar number. Either uid or mobile is required to verify whether an account exists.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
