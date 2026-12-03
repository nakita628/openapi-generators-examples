import { Elysia } from 'elysia'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../../components/schemas'
import { TestInternetDownloadSpeedModel } from './model'

export const testInternetDownloadSpeed = new Elysia()
  .model({
    Example16: Example16Schema,
    TestInternetDownloadSpeedRequest: TestInternetDownloadSpeedRequestSchema,
  })
  .post('/test_internet_download_speed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TestInternetDownloadSpeedRequest',
    response: { 200: 'Example16' },
    detail: {
      tags: ['Device Info'],
      summary: 'Test Internet Download Speed',
      description:
        '**Update:** This seems to have been removed. Returns 404 Not Found.\n\nThis endpoint tests internet download speed. Any sample file URL can be provided.',
      operationId: 'TestInternetDownloadSpeed',
    },
  })
