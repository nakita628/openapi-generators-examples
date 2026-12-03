import { Elysia, t } from 'elysia'
import { AppDeviceIDRequestSchema, Example11Schema } from '../../components/schemas'
import { GetAppDeviceIdModel } from './model'

export const getAppDeviceId = new Elysia()
  .model({ AppDeviceIDRequest: AppDeviceIDRequestSchema, Example11: Example11Schema })
  .post('/get_app_device_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppDeviceIDRequest',
    response: { 200: 'Example11', 404: t.Void() },
    detail: {
      tags: ['Device Info'],
      summary: 'App Device ID',
      description:
        'This gives "app device id", "certificate" and "signed data".  \nThe `app_id` in the request is mandatory and refers to Chromecast backdrop/screensaver app. It has to be set to `E8C28D3C`.  \n\nThe certificate is valid and issued by `Chromecast ICA 6 (Audio Assist), Google Inc`.\n\nNot sure what the other two are.',
      operationId: 'AppDeviceID',
    },
  })
