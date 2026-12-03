import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeviceFeaturesSchema, DeviceInfoSchema, HTTPValidationErrorSchema } from '../components'

export const deviceHandler = new Hono().post(
  '/device/detect',
  describeRoute({
    description:
      'Use device service banners and mac address captured by your network port scanner, vulnerability assessment or asset discovery tools to detect device maker, model and firmware information',
    operationId: 'detect_device',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceInfoSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    security: [{ 'api-key-header': [] }],
    summary: 'Detect iot device by service banners and mac address',
    tags: ['device'],
  }),
  validator('json', Schema.toStandardSchemaV1(DeviceFeaturesSchema)),
  (c) => { throw new Error('Not implemented') },
)
