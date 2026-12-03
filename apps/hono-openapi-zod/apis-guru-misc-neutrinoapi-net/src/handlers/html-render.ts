import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema } from '../components'

export const htmlRenderHandler = new Hono().post(
  '/html-render',
  describeRoute({
    deprecated: false,
    description: 'Render HTML content to PDF, JPG or PNG',
    operationId: 'HTMLRender',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.file().default('')) } },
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
    z.object({
      content: z
        .string()
        .meta({
          description:
            'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
        }),
      css: z
        .string()
        .meta({
          description: "Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'",
        })
        .exactOptional(),
      delay: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .meta({
          description:
            'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description:
            'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        })
        .exactOptional(),
      format: z
        .string()
        .default('PDF')
        .meta({ description: 'Which format to output, available options are: PDF, PNG, JPG' })
        .exactOptional(),
      grayscale: z
        .stringbool()
        .default(false)
        .meta({ description: 'Render the final document in grayscale' })
        .exactOptional(),
      header: z
        .string()
        .meta({
          description:
            'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        })
        .exactOptional(),
      'ignore-certificate-errors': z
        .stringbool()
        .default(false)
        .meta({ description: 'Ignore any TLS/SSL certificate errors' })
        .exactOptional(),
      'image-height': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
        })
        .exactOptional(),
      'image-width': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1024)
        .meta({
          description:
            'If rendering to an image format (PNG or JPG) use this image width (in pixels)',
        })
        .exactOptional(),
      landscape: z
        .stringbool()
        .default(false)
        .meta({ description: 'Set the document to landscape orientation' })
        .exactOptional(),
      margin: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ description: 'The document margin (in mm)' })
        .exactOptional(),
      'margin-bottom': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ description: 'The document bottom margin (in mm)' })
        .exactOptional(),
      'margin-left': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ description: 'The document left margin (in mm)' })
        .exactOptional(),
      'margin-right': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ description: 'The document right margin (in mm)' })
        .exactOptional(),
      'margin-top': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ description: 'The document top margin (in mm)' })
        .exactOptional(),
      'page-height': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Set the PDF page height explicitly (in mm)' })
        .exactOptional(),
      'page-size': z
        .string()
        .default('A4')
        .meta({
          description:
            'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
        })
        .exactOptional(),
      'page-width': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Set the PDF page width explicitly (in mm)' })
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(300)
        .meta({
          description:
            'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
        })
        .exactOptional(),
      title: z.string().meta({ description: 'The document title' }).exactOptional(),
      zoom: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .meta({
          description:
            'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
