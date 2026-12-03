import { t, type UnwrapSchema } from 'elysia'

export const HtmlRenderModel = {
  HTMLRenderBody: t.Object({
    content: t.String({
      description:
        'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
    }),
    css: t.Optional(
      t.String({
        description: "Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'",
      }),
    ),
    delay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
        default: 0,
      }),
    ),
    footer: t.Optional(
      t.String({
        description:
          'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'Which format to output, available options are: PDF, PNG, JPG',
        default: 'PDF',
      }),
    ),
    grayscale: t.Optional(
      t.BooleanString({ description: 'Render the final document in grayscale', default: false }),
    ),
    header: t.Optional(
      t.String({
        description:
          'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
      }),
    ),
    'ignore-certificate-errors': t.Optional(
      t.BooleanString({ description: 'Ignore any TLS/SSL certificate errors', default: false }),
    ),
    'image-height': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
      }),
    ),
    'image-width': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If rendering to an image format (PNG or JPG) use this image width (in pixels)',
        default: 1024,
      }),
    ),
    landscape: t.Optional(
      t.BooleanString({ description: 'Set the document to landscape orientation', default: false }),
    ),
    margin: t.Optional(
      t.Numeric({ format: 'double', description: 'The document margin (in mm)', default: 0 }),
    ),
    'margin-bottom': t.Optional(
      t.Numeric({
        format: 'double',
        description: 'The document bottom margin (in mm)',
        default: 0,
      }),
    ),
    'margin-left': t.Optional(
      t.Numeric({ format: 'double', description: 'The document left margin (in mm)', default: 0 }),
    ),
    'margin-right': t.Optional(
      t.Numeric({ format: 'double', description: 'The document right margin (in mm)', default: 0 }),
    ),
    'margin-top': t.Optional(
      t.Numeric({ format: 'double', description: 'The document top margin (in mm)', default: 0 }),
    ),
    'page-height': t.Optional(
      t.Numeric({ format: 'double', description: 'Set the PDF page height explicitly (in mm)' }),
    ),
    'page-size': t.Optional(
      t.String({
        description:
          'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
        default: 'A4',
      }),
    ),
    'page-width': t.Optional(
      t.Numeric({ format: 'double', description: 'Set the PDF page width explicitly (in mm)' }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
        default: 300,
      }),
    ),
    title: t.Optional(t.String({ description: 'The document title' })),
    zoom: t.Optional(
      t.Numeric({
        format: 'double',
        description:
          'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
        default: 1,
      }),
    ),
  }),
  HTMLRenderResponse200: t.File({ default: '' }),
} as const

export type HtmlRenderModel = {
  [k in keyof typeof HtmlRenderModel]: UnwrapSchema<(typeof HtmlRenderModel)[k]>
}
