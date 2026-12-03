import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SupportedDevicesInfoSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SupportedDevicesModel } from './model'

export const supportedDevices = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SupportedDevicesInfo: SupportedDevicesInfoSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/supported_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: SupportedDevicesModel.supported_devicesQuery,
    response: { 200: 'SupportedDevicesInfo', 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: 'このビルドでサポートされている、音声合成モデルの推論デバイスを取得する',
      description:
        'このビルドでサポートされている、音声合成モデルの推論デバイスを返します。<br>\n通常、下記の値が返されます。true であっても実際に推論デバイスが利用可能とは限りません。\n- Windows: `{"cpu": true, "cuda": false, "dml": true}`\n- macOS: `{"cpu": true, "cuda": false, "dml": false}`\n- Linux: `{"cpu": true, "cuda": true, "dml": false}`',
      operationId: 'supported_devices',
    },
  })
