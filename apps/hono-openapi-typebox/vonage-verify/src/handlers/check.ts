import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CheckErrorResponseSchema, CheckRequestSchema, CheckResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const checkHandler = new Hono().post(
  '/check/:format',
  describeRoute({
    description:
      'Use Verify check to confirm that the PIN you received from your user matches the one sent by Vonage in your Verify request.\n\n1. Send the verification `code` that your user supplied, with the corresponding `request_id` from the Verify request.\n2. Check the `status` of the response to determine if the code the user supplied matches the one sent by Vonage.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    operationId: 'verifyCheck',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'incorrect-code': {
                summary: 'PIN code is incorrect',
                value: {
                  error_text: 'The code inserted does not match the expected value',
                  status: '16',
                },
              },
              'internal-error': {
                summary: 'Internal Error',
                value: { error_text: 'Internal Error', status: '5' },
              },
              'invalid-creds': {
                summary: 'Invalid credentials',
                value: { error_text: 'Bad credentials', status: '4' },
              },
              'invalid-param': {
                summary: 'Invalid parameter',
                value: { error_text: 'Invalid value for param: request_id', status: '3' },
              },
              'missing-param': {
                summary: 'Missing a parameter',
                value: { error_text: 'Missing api_key', status: '2' },
              },
              success: {
                summary: 'The supplied code is correct for this request. Verification successful.',
                value: {
                  currency: 'EUR',
                  estimated_price_messages_sent: '0.03330000',
                  event_id: '0A00000012345678',
                  price: '0.10000000',
                  request_id: 'abcdef0123456789abcdef0123456789',
                  status: '0',
                },
              },
              throttled: {
                summary: 'Request limit exceeded',
                value: { error_text: 'Throttled', status: '1' },
              },
              'too-many-fails': {
                summary: 'Too many incorrect codes',
                value: {
                  error_text: 'The wrong code was provided too many times. Request terminated',
                  status: '17',
                },
              },
              'unknown-requestid': {
                summary: 'This request_id is unknown or inactive',
                value: {
                  error_text:
                    "The Vonage platform was unable to process this message for the following reason: Request 'abcdef0123456789abcdef0123456789' was not found or it has been verified already.",
                  status: '6',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(Type.Union([CheckResponseSchema, CheckErrorResponseSchema])),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Union([CheckResponseSchema, CheckErrorResponseSchema])),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Verify Check',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator('form', toStandardSchemaV1(CheckRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
