import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(Example16Schema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Test Internet Download Speed',
    tags: ['Device Info'],
  }),
  validator('json', toStandardSchemaV1(TestInternetDownloadSpeedRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
