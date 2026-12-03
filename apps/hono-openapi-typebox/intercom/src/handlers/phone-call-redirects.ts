import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePhoneSwitchRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  PhoneSwitchSchema,
} from '../components'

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

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  describeRoute({
    summary: 'Create a phone Switch',
    tags: ['Switch'],
    operationId: 'createPhoneSwitch',
    description:
      "You can use the API to deflect phone calls to the Intercom Messenger.\nCalling this endpoint will send an SMS with a link to the Messenger to the phone number specified.\n\nIf custom attributes are specified, they will be added to the user or lead's custom data attributes.\n",
    responses: {
      '200': {
        description: 'successful',
        content: {
          'application/json': {
            examples: {
              successful: {
                value: {
                  url: 'http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059',
                  type: 'phone_call_redirect',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(PhoneSwitchSchema)),
          },
        },
      },
      '400': {
        description: 'The phone number lookup or the SMS send failed',
        content: {
          'application/json': {
            examples: {
              'bad request - exception sending sms': {
                value: {
                  error_key: 'sms_failed',
                  message: 'SMS was not sent due to an unknown error',
                },
              },
              'bad request - invalid number': {
                value: { error_key: 'invalid_phone_number', message: 'Invalid phone number' },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            examples: {
              Unauthorized: {
                value: {
                  type: 'error.list',
                  request_id: 'e1ed4f34-9477-492a-8ddb-22f10af39734',
                  errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                },
              },
              'Feature not available': {
                value: {
                  type: 'error.list',
                  request_id: '79b635fd-f1f6-4404-aa83-5782675987fb',
                  errors: [
                    { code: 'unauthorized', message: 'App does not have access to this feature' },
                  ],
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
          },
        },
      },
      '422': {
        description:
          'The request was invalid. The response is an object with a single `error_key`: `caller_phone` when `phone` is missing, `invalid_phone_number`, `landline_phone`, `twilio_settings` when the workspace has no Twilio account to send the SMS, or `context` when `custom_attributes` is invalid. Any other invalid input returns its own key, such as `send_notification` or `country`.',
        content: {
          'application/json': {
            examples: {
              'Invalid phone number': { value: { error_key: 'invalid_phone_number' } },
              'unprocessable entity': { value: { error_key: 'landline_phone' } },
              'Twilio account not found': { value: { error_key: 'twilio_settings' } },
              'Missing phone number': { value: { error_key: 'caller_phone' } },
              'Invalid custom attributes': { value: { error_key: 'context' } },
            },
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  ),
  validator('json', toStandardSchemaV1(CreatePhoneSwitchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
