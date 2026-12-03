import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ControlErrorResponseSchema,
  ControlRequestSchema,
  ControlResponseSchema,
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

export const controlHandler = new Hono().post(
  '/control/:format',
  describeRoute({
    description:
      'Control the progress of your Verify requests. To cancel an existing Verify request, or to trigger the next verification event:\n\n\n1. Send a Verify control request with the appropriate command (`cmd`) for what you want to achieve.\n\n2. Check the `status` in the response.\n\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    operationId: 'verifyControl',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'cancel-early': {
                summary: 'Cancellation requested less than 30 seconds into the request',
                value: {
                  error_text:
                    "Verification request ['abcdef0123456789abcdef0123456789'] can't be cancelled within the first 30 seconds.",
                  status: '19',
                },
              },
              'cancel-late': {
                summary: 'Cancellation requested after too many retry attempts',
                value: {
                  error_text:
                    "Verification request  ['abcdef0123456789abcdef0123456789'] can't be cancelled now. Too many attempts to re-deliver have already been made.",
                  status: '19',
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
              'success-cancel': {
                summary: 'The request has been cancelled',
                value: { command: 'cancel', status: '0' },
              },
              'success-trigger': {
                summary: 'The next event has been triggered',
                value: { command: 'trigger_next_event', status: '0' },
              },
              throttled: {
                summary: 'Request limit exceeded',
                value: { error_text: 'Throttled', status: '1' },
              },
              'trigger-end': {
                summary: 'No more events to trigger',
                value: {
                  error_text:
                    "No more events are left to execute for the request ['abcdef0123456789abcdef0123456789']",
                  status: '19',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(Type.Union([ControlResponseSchema, ControlErrorResponseSchema])),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Union([ControlResponseSchema, ControlErrorResponseSchema])),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Verify Control',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator('form', toStandardSchemaV1(ControlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
