import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorThrottledSchema,
  NetworkUnblockSchema,
  NetworkUnblockResponseForbiddenSchema,
  NetworkUnblockResponseInvalidDurationSchema,
  NetworkUnblockResponseNotFoundSchema,
  NetworkUnblockResponseOkSchema,
  NetworkUnblockResponseUnprocessableNetworkSchema,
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

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  describeRoute({
    description:
      'Request to unblock a network that has been blocked due to potential fraud detection\n<div class="Vlt-callout Vlt-callout--critical">\n  <div class="Vlt-callout__content">\n    <h4>Network Unblock is switched off by default.</h4>\n    Please contact Sales to enable the Network Unblock API for your account.\n  </div>\n</div>',
    operationId: 'networkUnblock',
    responses: {
      '202': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NetworkUnblockResponseOkSchema)),
          },
        },
        description: 'Accepted',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NetworkUnblockResponseForbiddenSchema)),
          },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NetworkUnblockResponseNotFoundSchema)),
          },
        },
        description: 'Not Found',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  NetworkUnblockResponseUnprocessableNetworkSchema,
                  NetworkUnblockResponseInvalidDurationSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Rate Limited',
      },
    },
    summary: 'Request a network unblock',
    tags: ['Fraud Management'],
  }),
  validator('json', toStandardSchemaV1(NetworkUnblockSchema)),
  (c) => { throw new Error('Not implemented') },
)
