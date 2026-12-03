import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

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

export const convertHandler = new Hono()
  .post(
    '/convert/url/pdf',
    describeRoute({
      deprecated: false,
      description:
        'Automate URL to PDF Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to render web pages to PDF using Headless Chrome.\n\nGet resulted PDF even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before saving a web page to PDF, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-pdf](https://dataflowkit.com/url-to-pdf)',
      operationId: 'url-to-pdf',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain; charset=utf-8': {
              example:
                'https://dfk-storage-ny3.nyc3.digitaloceanspaces.com/5e5d2864ebb755000188c2c5/url_pdf2020-05-06_20%3A00.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=KMGZH6JMEM75FTB4EEVL%2F20200506%2Fnyc3%2Fs3%2Faws4_request&X-Amz-Date=20200506T200046Z&X-Amz-Expires=3600&X-Amz-SignedHeaders=host&X-Amz-Signature=737740ad471acf45120709a07de7440287e1daa17599a44b8668f6586030e6be',
            },
          },
          description: 'A PDF file.',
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
      summary: 'Save web page as PDF',
      tags: ['url-to-pdf'],
    }),
    validator('json', toStandardSchemaV1(Url2pdfrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert/url/screenshot',
    describeRoute({
      deprecated: false,
      description:
        'Automate URL to Screenshot Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to convert web pages to screenshots using Headless Chrome.\n\nGet resulted pictures in JPG or PNG formats even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before capturing a web page, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-screenshot](https://dataflowkit.com/url-to-screenshot)',
      operationId: 'url-to-screenshot',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain; charset=utf-8': {
              example:
                'https://dfk-storage-ny3.nyc3.digitaloceanspaces.com/5e5d2864ebb755000188c2c5/url_screenshot2020-05-06_20%3A02.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=KMGZH6JMEM75FTB4EEVL%2F20200506%2Fnyc3%2Fs3%2Faws4_request&X-Amz-Date=20200506T200305Z&X-Amz-Expires=3600&X-Amz-SignedHeaders=host&X-Amz-Signature=1c1c39fab3e9b0a8806fc4fd6690b335758d12a926a635c08c7301f87ff9279b',
            },
          },
          description: 'Returns jpg or png file.',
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
      summary: 'Capture web page Screenshots.',
      tags: ['url-to-screenshot'],
    }),
    validator('json', toStandardSchemaV1(Url2screenshotrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
