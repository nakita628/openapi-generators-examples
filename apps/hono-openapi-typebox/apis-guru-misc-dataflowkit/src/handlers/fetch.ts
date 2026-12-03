import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FetchrequestSchema } from '../components'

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

export const fetchHandler = new Hono().post(
  '/fetch',
  describeRoute({
    deprecated: false,
    description: 'Use fetch endpoint to download web pages.',
    operationId: 'fetch',
    responses: {
      '200': {
        content: {
          'text/html; charset=utf-8': {
            example:
              '<html>\n    <head></head>\n    <body>{\n    &#34;ip&#34;: &#34;178.171.21.156&#34;,\n    &#34;city&#34;: &#34;Singapore&#34;,\n    &#34;region&#34;: null,\n    &#34;region_code&#34;: null,\n    &#34;country&#34;: &#34;SG&#34;,\n    &#34;country_code&#34;: &#34;SG&#34;,\n    &#34;country_code_iso3&#34;: &#34;SGP&#34;,\n    &#34;country_capital&#34;: &#34;Singapore&#34;,\n    &#34;country_tld&#34;: &#34;.sg&#34;,\n    &#34;country_name&#34;: &#34;Singapore&#34;,\n    &#34;continent_code&#34;: &#34;AS&#34;,\n    &#34;in_eu&#34;: false,\n    &#34;postal&#34;: &#34;18&#34;,\n    &#34;latitude&#34;: 1.2929,\n    &#34;longitude&#34;: 103.8547,\n    &#34;timezone&#34;: &#34;Asia/Singapore&#34;,\n    &#34;utc_offset&#34;: &#34;+0800&#34;,\n    &#34;country_calling_code&#34;: &#34;+65&#34;,\n    &#34;currency&#34;: &#34;SGD&#34;,\n    &#34;currency_name&#34;: &#34;Dollar&#34;,\n    &#34;languages&#34;: &#34;cmn,en-SG,ms-SG,ta-SG,zh-SG&#34;,\n    &#34;country_area&#34;: 692.7,\n    &#34;country_population&#34;: 4701069.0,\n    &#34;asn&#34;: &#34;AS9009&#34;,\n    &#34;org&#34;: &#34;M247 Ltd&#34;\n}</body>\n</html>',
          },
          'text/plain; charset=utf-8': {
            example:
              'https://dfk-storage-ny3.nyc3.digitaloceanspaces.com/5e5d2864ebb755000188c2c5/ipapi.co_2020-05-06_19%3A32.html?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=KMGZH6JMEM75FTB4EEVL%2F20200506%2Fnyc3%2Fs3%2Faws4_request&X-Amz-Date=20200506T193209Z&X-Amz-Expires=3600&X-Amz-SignedHeaders=host&X-Amz-Signature=86675afdbabc18027cb1d78cb6faf35df2137940b6b8e9e526006bb66afbfae7',
          },
        },
        description: 'Returns utf8 encoded web page content.',
      },
      '400': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              invalidURL: { summary: 'Invalid request URL', value: 'Invalid request URL' },
              noFields: { summary: 'No fields to scrape', value: 'No fields to scrape' },
            },
          },
        },
        description: 'Bad Request. Invalid payload specified.',
      },
      '401': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              No_api: { summary: 'No API Key provided', value: 'No API Key provided' },
              invalid: { summary: 'Invalid API key', value: 'Invalid API key' },
            },
          },
        },
        description: 'Unauthorized. `api_key` parameter is missed or incorrect',
      },
      '500': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              fetchFailed: { summary: 'Process fetch failed.', value: 'Process fetch failed.' },
              singleProcessFailed: {
                summary: 'Create single process failed',
                value: 'Create single process failed',
              },
            },
          },
        },
        description:
          "Internal Server Error is a very general HTTP status code that means something has gone wrong on the web site's server.",
      },
    },
    summary: 'Download web page content',
    tags: ['fetch'],
  }),
  validator('json', toStandardSchemaV1(FetchrequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
