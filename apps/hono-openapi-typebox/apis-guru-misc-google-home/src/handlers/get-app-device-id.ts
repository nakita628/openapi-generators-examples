import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AppDeviceIDRequestSchema, Example11Schema } from '../components'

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

export const getAppDeviceIdHandler = new Hono().post(
  '/get_app_device_id',
  describeRoute({
    deprecated: false,
    description:
      'This gives "app device id", "certificate" and "signed data".  \nThe `app_id` in the request is mandatory and refers to Chromecast backdrop/screensaver app. It has to be set to `E8C28D3C`.  \n\nThe certificate is valid and issued by `Chromecast ICA 6 (Audio Assist), Google Inc`.\n\nNot sure what the other two are.',
    operationId: 'AppDeviceID',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              app_device_id: '...',
              certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
              signed_data: 'HAjp...',
            },
            schema: resolver(toStandardSchemaV1(Example11Schema)),
          },
        },
        description: '',
        headers: {},
      },
      '404': { description: 'Not Found' },
    },
    summary: 'App Device ID',
    tags: ['Device Info'],
  }),
  validator('json', toStandardSchemaV1(AppDeviceIDRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
