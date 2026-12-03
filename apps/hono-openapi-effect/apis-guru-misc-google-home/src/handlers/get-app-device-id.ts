import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AppDeviceIDRequestSchema, Example11Schema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(Example11Schema)),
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
  validator('json', Schema.toStandardSchemaV1(AppDeviceIDRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
