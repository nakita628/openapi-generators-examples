import { Elysia, t } from 'elysia'
import { SdkDownloadModel } from './model'

export const sdkDownload = new Elysia().get('/sdk-download/:type', ({ params }) => { throw new Error('Not implemented') }, {
  params: SdkDownloadModel.SDKDownloadParams,
  response: { 200: t.Void() },
  detail: { tags: ['SDK'], summary: 'SDK Download', operationId: 'SDK Download' },
})
