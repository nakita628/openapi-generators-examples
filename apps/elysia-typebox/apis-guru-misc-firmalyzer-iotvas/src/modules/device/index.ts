import { Elysia } from 'elysia'
import {
  DeviceFeaturesSchema,
  DeviceInfoSchema,
  FirmwareInfoSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
  VulnerabilitySchema,
} from '../../components/schemas'
import { DeviceModel } from './model'

export const device = new Elysia()
  .model({
    DeviceFeatures: DeviceFeaturesSchema,
    DeviceInfo: DeviceInfoSchema,
    FirmwareInfo: FirmwareInfoSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
    Vulnerability: VulnerabilitySchema,
  })
  .post('/device/detect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceFeatures',
    response: { 200: 'DeviceInfo', 422: 'HTTPValidationError' },
    detail: {
      tags: ['device'],
      summary: 'Detect iot device by service banners and mac address',
      description:
        'Use device service banners and mac address captured by your network port scanner, vulnerability assessment or asset discovery tools to detect device maker, model and firmware information',
      operationId: 'detect_device',
      security: [{ 'api-key-header': [] }],
    },
  })
