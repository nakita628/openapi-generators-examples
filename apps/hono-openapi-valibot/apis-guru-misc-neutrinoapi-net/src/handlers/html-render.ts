import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema } from '../components'

export const htmlRenderHandler = new Hono().post(
  '/html-render',
  describeRoute({
    deprecated: false,
    description: 'Render HTML content to PDF, JPG or PNG',
    operationId: 'HTMLRender',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.optional(v.file(), '')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'HTML Render',
    tags: ['Imaging'],
  }),
  validator(
    'form',
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
        ),
      ),
      css: v.optional(
        v.pipe(
          v.string(),
          v.description("Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'"),
        ),
      ),
      delay: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '0',
        ),
        v.description(
          'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
        ),
        v.metadata({ default: 0 }),
      ),
      footer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
          ),
        ),
      ),
      format: v.pipe(
        v.optional(v.string(), 'PDF'),
        v.description('Which format to output, available options are: PDF, PNG, JPG'),
      ),
      grayscale: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Render the final document in grayscale'),
      ),
      header: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
          ),
        ),
      ),
      'ignore-certificate-errors': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Ignore any TLS/SSL certificate errors'),
      ),
      'image-height': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
          ),
        ),
      ),
      'image-width': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '1024',
        ),
        v.description(
          'If rendering to an image format (PNG or JPG) use this image width (in pixels)',
        ),
        v.metadata({ default: 1024 }),
      ),
      landscape: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Set the document to landscape orientation'),
      ),
      margin: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.description('The document margin (in mm)'),
        v.metadata({ default: 0 }),
      ),
      'margin-bottom': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.description('The document bottom margin (in mm)'),
        v.metadata({ default: 0 }),
      ),
      'margin-left': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.description('The document left margin (in mm)'),
        v.metadata({ default: 0 }),
      ),
      'margin-right': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.description('The document right margin (in mm)'),
        v.metadata({ default: 0 }),
      ),
      'margin-top': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '0',
        ),
        v.description('The document top margin (in mm)'),
        v.metadata({ default: 0 }),
      ),
      'page-height': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Set the PDF page height explicitly (in mm)'),
        ),
      ),
      'page-size': v.pipe(
        v.optional(v.string(), 'A4'),
        v.description(
          'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
        ),
      ),
      'page-width': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Set the PDF page width explicitly (in mm)'),
        ),
      ),
      timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '300',
        ),
        v.description(
          'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
        ),
        v.metadata({ default: 300 }),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The document title'))),
      zoom: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '1',
        ),
        v.description(
          'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
        ),
        v.metadata({ default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
