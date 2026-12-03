import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  error: z.string().meta({ description: 'invalid_parameter' }).exactOptional(),
                  error_description: z
                    .string()
                    .meta({
                      description:
                        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  URI parameter is missing or invalid  Doctype parameter is missing or invalid  Description parameter is missing or invalid  Docid parameter is missing or invalid  Issuedate parameter is missing orinvalid  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid   URI already exists in this account   URI already exists in another account',
                    })
                    .exactOptional(),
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
                z.object({
                  error: z.string().meta({ description: 'invalid_client_id' }).exactOptional(),
                  error_description: z
                    .string()
                    .meta({ description: 'The client_id parameter is invalid' })
                    .exactOptional(),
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
                z.object({
                  error: z.string().meta({ description: 'invalid_digilocker_id' }).exactOptional(),
                  error_description: z
                    .string()
                    .meta({ description: 'The digilockerid parameter is invalid' })
                    .exactOptional(),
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
                z.object({
                  error: z.string().meta({ description: 'unexpected_error' }).exactOptional(),
                  error_description: z
                    .string()
                    .meta({ description: 'Internal server error' })
                    .exactOptional(),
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
                z.object({
                  error: z.any().meta({ description: 'invalid_parameter' }).exactOptional(),
                  error_description: z
                    .any()
                    .meta({
                      description:
                        'One or more of the mandatory parameters is missing or invalid. The error description text will contain one or more of the following error texts:|-  Either one of uid or mobile number is mandatory  Timestamp parameter is missing or invalid  HMAC parameter is missing or invalid',
                    })
                    .exactOptional(),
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
                z.object({
                  error: z.string().meta({ description: 'invalid_client_id' }).exactOptional(),
                  error_description: z
                    .string()
                    .meta({ description: 'The client_id parameter is invalid' })
                    .exactOptional(),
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
                z.object({
                  error: z.any().meta({ description: 'unexpected_error' }).exactOptional(),
                  error_description: z
                    .any()
                    .meta({ description: 'Internal server error' })
                    .exactOptional(),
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
