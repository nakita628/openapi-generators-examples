import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, SupportedDevicesInfoSchema } from '../components'

export const supportedDevicesHandler = new Hono().get(
  '/supported_devices',
  describeRoute({
    tags: ['音声合成モデル管理'],
    summary: 'このビルドでサポートされている、音声合成モデルの推論デバイスを取得する',
    description:
      'このビルドでサポートされている、音声合成モデルの推論デバイスを返します。<br>\n通常、下記の値が返されます。true であっても実際に推論デバイスが利用可能とは限りません。\n- Windows: `{"cpu": true, "cuda": false, "dml": true}`\n- macOS: `{"cpu": true, "cuda": false, "dml": false}`\n- Linux: `{"cpu": true, "cuda": true, "dml": false}`',
    operationId: 'supported_devices',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(SupportedDevicesInfoSchema) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        core_version: v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
