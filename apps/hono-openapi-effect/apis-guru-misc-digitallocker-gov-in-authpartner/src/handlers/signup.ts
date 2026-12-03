import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DemoAuthResponseSchema,
  DemoAuthVerifyResponseSchema,
  Response10Schema,
  Response11Schema,
  Response12Schema,
  Response7Schema,
  Response8Schema,
  Response9Schema,
} from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup/1/demoauthverify',
    describeRoute({
      description:
        'This API is used to verify the OTP sent by DigiLocker during the sign up API call above.',
      operationId: 'Verify OTP id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DemoAuthVerifyResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([Response7Schema, Response8Schema, Response9Schema]),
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
      summary: 'Verify OTP',
      tags: ['DigiLocker Sign up APIs'],
    }),
    validator(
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
          otp: Schema.optionalKey(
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
              .annotate({ description: 'The OTP provided by the user.' }),
          ),
          ts: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide a timestamp value in UNIX (or POSIX) format in IST time zone in seconds. This timestamp value must not be older than 30 minutes.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signup/2/demoauth',
    describeRoute({
      description:
        'This API is used to validate Aadhaar details and verify the mobile number by generating an OTP. This API call, if successful, will be followed by verify OTP call by the partner application if the user is online or available to perform OTP validation as indicated in verification parameter',
      operationId: 'SIGN UP id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DemoAuthResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([Response10Schema, Response11Schema, Response12Schema]),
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
      summary: 'SIGN UP',
      tags: ['DigiLocker Sign up APIs'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide the client id that was created during the application registration process on Partners Portal.',
            }),
          ),
          consent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The consent indicator from the user for performing demographic authentication using Aadhaar details. This Partner Application must capture the user consent for performing the Aadhaar demographic authentication. The possible values are ‘Y’ and ‘N’. The sign up request will be processed only when this indicator is ‘Y’.',
            }),
          ),
          demoauth: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The parameter indicates whether Aadhaar demographic authentication must be successful for creating DigiLocker account. The possible values are ‘Y’ and ‘N’. The value of ‘Y’ will perform Aadhaar demographic authentication and will return errors if any in response. The value of ‘N’ will also perform Aadhaar demographic authentication but will return any error in case of authentication failure. It will create a basic mobile based account for the user. Value ‘N’ should be used when the user account needs to be created in the absence of the user.',
            }),
          ),
          dob: Schema.optionalKey(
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
                  'This is date of birth of the user as mentioned in Aadhaar in DDMMYYYY format.',
              }),
          ),
          gender: Schema.optionalKey(
            Schema.Literals(['M', 'F', 'T']).annotate({
              description:
                'This is gender of the user as mentioned in Aadhaar. The possible values are M, F, T for male, female and transgender respectively.',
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
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'This is name of the user as mentioned in Aadhaar.',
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
          verification: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The parameter indicates whether the mobile number provided above should be validated by DigiLocker. If this parameter is ‘Y’, the DigiLocker sends an OTP to verify the mobile number. In this case the client application will call the second API to validate the OTP. The user will be signed on only after successful OTP validation. This flow should be used when the user account is created by user himself/herself or the user is present to provide the OTP. If this parameter is ‘N’, the user account will be created without OTP validation. The OTP validation will be performed when the user signs in for the first time in DigiLocker. This flow should be used when the user account needs to be created in the absence of the user.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
