import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../components'

export const testInternetDownloadSpeedHandler = new Hono().post(
  '/test_internet_download_speed',
  describeRoute({
    deprecated: false,
    description:
      '**Update:** This seems to have been removed. Returns 404 Not Found.\n\nThis endpoint tests internet download speed. Any sample file URL can be provided.',
    operationId: 'TestInternetDownloadSpeed',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              bytes_received: 31457280,
              response_code: 200,
              time_for_data_fetch: 4722,
              time_for_http_response: 316,
            },
            schema: resolver(Schema.toStandardSchemaV1(Example16Schema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Test Internet Download Speed',
    tags: ['Device Info'],
  }),
  validator('json', Schema.toStandardSchemaV1(TestInternetDownloadSpeedRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
