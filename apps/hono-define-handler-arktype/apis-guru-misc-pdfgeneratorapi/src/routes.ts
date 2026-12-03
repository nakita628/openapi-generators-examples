import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DataSchema = type({ 'id?': 'number.integer', 'name?': 'string' })

export type Data = typeof DataSchema.infer

export const BatchDataSchema = type(
  type({ 'data?': DataSchema, 'template?': type('number.integer').describe('Template id') }),
).array()

export type BatchData = typeof BatchDataSchema.infer

export const ComponentSchema = type({
  'cls?': type
    .enumerated(
      'labelComponent',
      'numberComponent',
      'textComponent',
      'imageComponent',
      'dateComponent',
      'hlineComponent',
      'vlineComponent',
      'tableComponent',
      'compositeComponent',
      'barcodeComponent',
      'qrcodeComponent',
      'chartComponent',
      'rectangleComponent',
      'headerComponent',
      'footerComponent',
      'checkboxComponent',
      'radioComponent',
    )
    .describe('Defines component class/type'),
  'dataIndex?': type('string').describe(
    'Defines data field for Table and Container components which are used to iterate over list of items',
  ),
  'height?': type('number').describe('Height in units'),
  'id?': type('string').describe('Component id'),
  'left?': type('number').describe('Position from the page left in units'),
  'top?': type('number').describe('Position from the page top in units'),
  'value?': type('string').describe('Component value'),
  'width?': type('number').describe('Width in units'),
  'zindex?': type('number.integer').describe(
    'Defines the rendering order on page. Components with smaller zindex are rendered before',
  ),
}).describe('Template component definition')

export type Component = typeof ComponentSchema.infer

export const TemplateSchema = type({
  'id?': type('number.integer').describe('Unique identifier'),
  'modified?': type('string').describe('Timestamp when the template was modified'),
  'name?': type('string').describe('Template name'),
  'owner?': type('boolean').describe('Indicates if the workspace is the owner of the template'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
}).describe('Template object')

export type Template = typeof TemplateSchema.infer

export const TemplateDefinitionSchema = type({
  'dataSettings?': type({
    'filterBy?': type(type({})).array(),
    'sortBy?': type(type({})).array(),
  }).describe('Defines filter and sort option for root data set.'),
  'editor?': type({ 'heightMultiplier?': 'number' }).describe(
    'Configuration preferences for the editor',
  ),
  'id?': type('number.integer').describe('Unique identifier'),
  'isDraft?': type('boolean').describe('Indicates if the template is a draft or published.'),
  'layout?': type({
    'emptyLabels?': type('number.integer').describe(
      'Defines how many pages or labels should be empty',
    ),
    'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
    'height?': type('number').describe('Page height in units'),
    'margins?': type({
      'bottom?': 'number',
      'left?': 'number',
      'right?': 'number',
      'top?': 'number',
    }).describe('Page margins in units'),
    'orientation?': type("'portrait' | 'landscape'").describe('Page orientation'),
    'repeatLayout?': type(
      type({
        'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
        'height?': type('number').describe('Page height in units'),
        'width?': type('number').describe('Page width in units'),
      }),
    )
      .or('null')
      .describe('Defines page size if layout is repeated on the page e.g sheet labels'),
    'rotation?': type('0 | 90 | 180 | 270').describe('Page rotation in degrees'),
    'unit?': type("'cm' | 'in'").describe('Measure unit'),
    'width?': type('number').describe('Page width in units'),
  }).describe('Defines template layout (e.g page format, margins).'),
  'name?': type('string').describe('Template name'),
  'pages?': type(
    type({
      'components?': type(ComponentSchema).array(),
      'height?': type('number').describe('Page height in units'),
      'margins?': type({
        'bottom?': type('number').describe('Page or label margin from bottom'),
        'right?': type('number').describe('Page or label margin from right'),
      }),
      'width?': type('number').describe('Page width in units'),
    }),
  )
    .array()
    .describe('Defines page or label size, margins and components on page or label'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
})

export type TemplateDefinition = typeof TemplateDefinitionSchema.infer

export const TemplateDefinitionNewSchema = type({
  'isDraft?': type('boolean').describe('Indicates if the template is a draft or published.'),
  'layout?': type({
    'emptyLabels?': type('number.integer').describe(
      'Defines how many pages or labels should be empty',
    ),
    'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
    'height?': type('number').describe('Page height in units'),
    'margins?': type({
      'bottom?': 'number',
      'left?': 'number',
      'right?': 'number',
      'top?': 'number',
    }).describe('Page margins in units'),
    'orientation?': type("'portrait' | 'landscape'").describe('Page orientation'),
    'repeatLayout?': type(
      type({
        'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
        'height?': type('number').describe('Page height in units'),
        'width?': type('number').describe('Page width in units'),
      }),
    )
      .or('null')
      .describe('Defines page size if layout is repeated on the page e.g sheet labels'),
    'rotaion?': type('0 | 90 | 180 | 270').describe('Page rotation in degrees'),
    'unit?': type("'cm' | 'in'").describe('Measure unit'),
    'width?': type('number').describe('Page width in units'),
  }).describe('Defines template layout (e.g page format, margins).'),
  name: type('string').describe('Template name'),
  'pages?': type(
    type({
      'components?': type(ComponentSchema).array(),
      'height?': type('number').describe('Page height in units'),
      'margins?': type({
        'bottom?': type('number').describe('Page or label margin from bottom'),
        'right?': type('number').describe('Page or label margin from right'),
      }),
      'width?': type('number').describe('Page width in units'),
    }),
  )
    .array()
    .describe('Defines page or label size, margins and components on page or label'),
  'tags?': type('string[]').describe('A list of tags assigned to a template'),
}).describe('Template configuration')

export type TemplateDefinitionNew = typeof TemplateDefinitionNewSchema.infer

export const WorkspaceSchema = type({
  'created_at?': 'string',
  'id?': type('number.integer').describe('Internal workspace id'),
  'identifier?': type('string').describe(
    'The unique workspace idenfitifer specified by your application',
  ),
  'is_master_workspace?': type('boolean').describe('True if a master workspace'),
})

export type Workspace = typeof WorkspaceSchema.infer

export const DocNameParamsSchema = type('string')
export const FormatParamsSchema = type("'pdf' | 'html' | 'zip' | 'xlsx'")
export const OutputParamsSchema = type("'base64' | 'url' | 'I'")
export const TemplateIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const WorkspaceIdParamsSchema = type('string')

export const JSONWebTokenAuthSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'JSON Web Token (JWT) is an open standard (RFC 7519) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object. This information can be verified and trusted because it is digitally signed. JWTs can be signed using a secret (with the HMAC algorithm) or a public/private key pair using RSA or ECDSA. For more information about JSON Web Tokens check [jwt.io](https://jwt.io).\n',
  scheme: 'bearer',
  type: 'http',
}

export const DocumentResponse = {
  content: {
    'application/json': {
      schema: type({
        'meta?': type({
          'content-type?': type('string').describe('Document content type.'),
          'display_name?': type('string').describe('Document name without the file extension.'),
          'encoding?': type('string').describe('Document encoding'),
          'name?': type('string').describe(
            'Document name. This value is automatically generated if name attribute is not defined in request.',
          ),
        }),
        'response?': type('string').describe(
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        ),
      }),
    },
  },
  description: 'Document data',
}
export const EditorUrlResponse = {
  content: { 'application/json': { schema: type({ 'response?': 'string' }) } },
  description:
    'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
}
export const Error401Response = {
  content: {
    'application/json': {
      schema: type({
        'error?': type
          .enumerated(
            'Authentication failed: request expired',
            'Authentication failed: signature or secret missing',
            'Authentication failed: workspace missing',
            'Authentication failed: key missing',
            "Authentication failed: property 'iss' (issuer) missing in JWT",
            "Authentication failed: property 'sub' (subject) missing in JWT",
            "Authentication failed: property 'exp' (expiration time) missing in JWT",
            "Authentication failed: invalid 'iss' (issuer)",
            'Authentication failed: incorrect signature',
            'Authentication failed',
          )
          .describe('Error description'),
        'status?': type('number.integer').describe('HTTP Error code'),
      }),
    },
  },
  description: 'Unauthorized',
}
export const Error403Response = {
  content: {
    'application/json': {
      schema: type({
        'error?': type(
          "'Your account has exceeded the monthly document generation limit.'",
        ).describe('Error description'),
        'status?': type('number.integer').describe('HTTP Error code'),
      }),
    },
  },
  description: 'Forbidden',
}
export const Error404Response = {
  content: {
    'application/json': {
      schema: type({
        'error?': type(
          "'Entity not found' | 'Resource not found' | 'None of the templates is available for the workspace.'",
        ).describe('Error description'),
        'status?': type('number.integer').describe('HTTP Error code'),
      }),
    },
  },
  description: 'Not Found',
}
export const Error422Response = {
  content: {
    'application/json': {
      schema: type({
        'error?': type(
          "'Unable to parse JSON, please check formatting' | 'Required parameter missing' | 'Required parameter missing: template definition not defined' | 'Required parameter missing: template not defined'",
        ).describe('Error description'),
        'status?': type('number.integer').describe('HTTP Error code'),
      }),
    },
  },
  description: 'Unprocessable Entity',
}
export const Error500Response = {
  content: {
    'application/json': {
      schema: type({
        'error?': type('string').describe('Error description'),
        'status?': type('number.integer').describe('HTTP Error code'),
      }),
    },
  },
  description: 'Internal Server Error',
}
export const ListOfTemplatesResponse = {
  content: { 'application/json': { schema: type({ 'response?': type(TemplateSchema).array() }) } },
  description: 'An array of template objects',
}
export const SuccessResponse = {
  content: {
    'application/json': { schema: type({ 'response?': type({ 'success?': 'boolean' }) }) },
  },
  description: 'The request was successfully executed.',
}
export const TemplateConfigResponse = {
  content: { 'application/json': { schema: type({ 'response?': TemplateDefinitionSchema }) } },
  description: 'Template configuration as JSON object',
}
export const WorkspaceResponse = {
  content: { 'application/json': { schema: type({ 'response?': WorkspaceSchema }) } },
  description: 'Workspace information',
}

export const getTemplatesHandler = defineHandler({
  response: { '~standard': type({ 'response?': type(TemplateSchema).array() })['~standard'] },
})

export const postTemplatesHandler = defineHandler({
  json: { '~standard': TemplateDefinitionNewSchema['~standard'] },
  response: { '~standard': type({ 'response?': TemplateDefinitionSchema })['~standard'] },
})

export const postTemplatesOutputHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
      'output?': "'base64' | 'url' | 'I'",
    })['~standard'],
  },
  json: { '~standard': BatchDataSchema['~standard'] },
  response: {
    '~standard': type({
      'meta?': type({
        'content-type?': type('string').describe('Document content type.'),
        'display_name?': type('string').describe('Document name without the file extension.'),
        'encoding?': type('string').describe('Document encoding'),
        'name?': type('string').describe(
          'Document name. This value is automatically generated if name attribute is not defined in request.',
        ),
      }),
      'response?': type('string').describe(
        'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      ),
    })['~standard'],
  },
})

export const getTemplatesTemplateIdHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'response?': TemplateDefinitionSchema })['~standard'] },
})

export const putTemplatesTemplateIdHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TemplateDefinitionNewSchema['~standard'] },
  response: { '~standard': type({ 'response?': TemplateDefinitionSchema })['~standard'] },
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'response?': type({ 'success?': 'boolean' }) })['~standard'] },
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'response?': TemplateDefinitionSchema })['~standard'] },
})

export const postTemplatesTemplateIdEditorHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'language?': "'en' | 'et' | 'cs' | 'sk' | 'ru'",
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'response?': 'string' })['~standard'] },
})

export const postTemplatesTemplateIdOutputHandler = defineHandler({
  query: {
    '~standard': type({
      templateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
      'output?': "'base64' | 'url' | 'I'",
    })['~standard'],
  },
  json: { '~standard': DataSchema['~standard'] },
  response: {
    '~standard': type({
      'meta?': type({
        'content-type?': type('string').describe('Document content type.'),
        'display_name?': type('string').describe('Document name without the file extension.'),
        'encoding?': type('string').describe('Document encoding'),
        'name?': type('string').describe(
          'Document name. This value is automatically generated if name attribute is not defined in request.',
        ),
      }),
      'response?': type('string').describe(
        'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      ),
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': type({ 'response?': WorkspaceSchema })['~standard'] },
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  query: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': type({ 'response?': type({ 'success?': 'boolean' }) })['~standard'] },
})
