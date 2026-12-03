import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DataSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12312] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Sample Data'] })),
  }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const BatchDataSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        data: DataSchema,
        template: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Template id'),
          v.metadata({ examples: [52272] }),
        ),
      }),
    ),
  ),
  v.metadata({
    examples: [
      [
        { data: { key: 'value' }, template: 52272 },
        { data: { key2: 'value2' }, template: 52273 },
      ],
    ],
  }),
)

export type BatchData = v.InferOutput<typeof BatchDataSchema>

export const ComponentSchema = v.pipe(
  v.partial(
    v.object({
      cls: v.pipe(
        v.picklist([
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
        ]),
        v.description('Defines component class/type'),
        v.metadata({ examples: ['labelComponent'] }),
      ),
      dataIndex: v.pipe(
        v.string(),
        v.description(
          'Defines data field for Table and Container components which are used to iterate over list of items',
        ),
        v.metadata({ examples: ['line_items'] }),
      ),
      height: v.pipe(v.number(), v.description('Height in units'), v.metadata({ examples: [1] })),
      id: v.pipe(
        v.string(),
        v.description('Component id'),
        v.metadata({ examples: ['component-12313'] }),
      ),
      left: v.pipe(
        v.number(),
        v.description('Position from the page left in units'),
        v.metadata({ examples: [2.5] }),
      ),
      top: v.pipe(
        v.number(),
        v.description('Position from the page top in units'),
        v.metadata({ examples: [4.2] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Component value'),
        v.metadata({ examples: ['${price}'] }),
      ),
      width: v.pipe(v.number(), v.description('Width in units'), v.metadata({ examples: [3.5] })),
      zindex: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
        ),
        v.metadata({ examples: [102] }),
      ),
    }),
  ),
  v.description('Template component definition'),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier'),
        v.metadata({ examples: [24382] }),
      ),
      modified: v.pipe(
        v.string(),
        v.description('Timestamp when the template was modified'),
        v.metadata({ examples: ['2017-10-21 11:49:28'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Template name'),
        v.metadata({ examples: ['Invoice template'] }),
      ),
      owner: v.pipe(
        v.boolean(),
        v.description('Indicates if the workspace is the owner of the template'),
        v.metadata({ examples: [true] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('A list of tags assigned to a template'),
        v.metadata({ examples: [['invoice', 'orders']] }),
      ),
    }),
  ),
  v.description('Template object'),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateDefinitionSchema = v.partial(
  v.object({
    dataSettings: v.pipe(
      v.partial(v.object({ filterBy: v.array(v.object({})), sortBy: v.array(v.object({})) })),
      v.description('Defines filter and sort option for root data set.'),
    ),
    editor: v.pipe(
      v.partial(v.object({ heightMultiplier: v.pipe(v.number(), v.metadata({ examples: [2] })) })),
      v.description('Configuration preferences for the editor'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier'),
      v.metadata({ examples: [24382] }),
    ),
    isDraft: v.pipe(
      v.boolean(),
      v.description('Indicates if the template is a draft or published.'),
      v.metadata({ examples: [true] }),
    ),
    layout: v.pipe(
      v.partial(
        v.object({
          emptyLabels: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Defines how many pages or labels should be empty'),
            v.metadata({ examples: [0] }),
          ),
          format: v.pipe(
            v.picklist(['A4', 'letter', 'custom']),
            v.description('Defines template page size'),
            v.metadata({ examples: ['A4'] }),
          ),
          height: v.pipe(
            v.number(),
            v.description('Page height in units'),
            v.metadata({ examples: [29.7] }),
          ),
          margins: v.pipe(
            v.partial(
              v.object({
                bottom: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                left: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                right: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                top: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
              }),
            ),
            v.description('Page margins in units'),
          ),
          orientation: v.pipe(
            v.picklist(['portrait', 'landscape']),
            v.description('Page orientation'),
            v.metadata({ examples: ['portrait'] }),
          ),
          repeatLayout: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  format: v.pipe(
                    v.picklist(['A4', 'letter', 'custom']),
                    v.description('Defines template page size'),
                    v.metadata({ examples: ['A4'] }),
                  ),
                  height: v.pipe(
                    v.number(),
                    v.description('Page height in units'),
                    v.metadata({ examples: [29.7] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('Page width in units'),
                    v.metadata({ examples: [21] }),
                  ),
                }),
              ),
            ),
            v.description('Defines page size if layout is repeated on the page e.g sheet labels'),
          ),
          rotation: v.pipe(
            v.union([v.literal(0), v.literal(90), v.literal(180), v.literal(270)]),
            v.description('Page rotation in degrees'),
            v.metadata({ examples: [0] }),
          ),
          unit: v.pipe(
            v.picklist(['cm', 'in']),
            v.description('Measure unit'),
            v.metadata({ examples: ['cm'] }),
          ),
          width: v.pipe(
            v.number(),
            v.description('Page width in units'),
            v.metadata({ examples: [21] }),
          ),
        }),
      ),
      v.description('Defines template layout (e.g page format, margins).'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Template name'),
      v.metadata({ examples: ['Invoice template'] }),
    ),
    pages: v.pipe(
      v.array(
        v.partial(
          v.object({
            components: v.array(ComponentSchema),
            height: v.pipe(
              v.number(),
              v.description('Page height in units'),
              v.metadata({ examples: [29.7] }),
            ),
            margins: v.partial(
              v.object({
                bottom: v.pipe(
                  v.number(),
                  v.description('Page or label margin from bottom'),
                  v.metadata({ examples: [0.5] }),
                ),
                right: v.pipe(
                  v.number(),
                  v.description('Page or label margin from right'),
                  v.metadata({ examples: [0.5] }),
                ),
              }),
            ),
            width: v.pipe(
              v.number(),
              v.description('Page width in units'),
              v.metadata({ examples: [21] }),
            ),
          }),
        ),
      ),
      v.description('Defines page or label size, margins and components on page or label'),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('A list of tags assigned to a template'),
      v.metadata({ examples: [['invoice', 'orders']] }),
    ),
  }),
)

export type TemplateDefinition = v.InferOutput<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = v.pipe(
  v.object({
    isDraft: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if the template is a draft or published.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.partial(
          v.object({
            emptyLabels: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Defines how many pages or labels should be empty'),
              v.metadata({ examples: [0] }),
            ),
            format: v.pipe(
              v.picklist(['A4', 'letter', 'custom']),
              v.description('Defines template page size'),
              v.metadata({ examples: ['A4'] }),
            ),
            height: v.pipe(
              v.number(),
              v.description('Page height in units'),
              v.metadata({ examples: [29.7] }),
            ),
            margins: v.pipe(
              v.partial(
                v.object({
                  bottom: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  left: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  right: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                  top: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
                }),
              ),
              v.description('Page margins in units'),
            ),
            orientation: v.pipe(
              v.picklist(['portrait', 'landscape']),
              v.description('Page orientation'),
              v.metadata({ examples: ['portrait'] }),
            ),
            repeatLayout: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    format: v.pipe(
                      v.picklist(['A4', 'letter', 'custom']),
                      v.description('Defines template page size'),
                      v.metadata({ examples: ['A4'] }),
                    ),
                    height: v.pipe(
                      v.number(),
                      v.description('Page height in units'),
                      v.metadata({ examples: [29.7] }),
                    ),
                    width: v.pipe(
                      v.number(),
                      v.description('Page width in units'),
                      v.metadata({ examples: [21] }),
                    ),
                  }),
                ),
              ),
              v.description('Defines page size if layout is repeated on the page e.g sheet labels'),
            ),
            rotaion: v.pipe(
              v.union([v.literal(0), v.literal(90), v.literal(180), v.literal(270)]),
              v.description('Page rotation in degrees'),
              v.metadata({ examples: [0] }),
            ),
            unit: v.pipe(
              v.picklist(['cm', 'in']),
              v.description('Measure unit'),
              v.metadata({ examples: ['cm'] }),
            ),
            width: v.pipe(
              v.number(),
              v.description('Page width in units'),
              v.metadata({ examples: [21] }),
            ),
          }),
        ),
        v.description('Defines template layout (e.g page format, margins).'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Template name'),
      v.metadata({ examples: ['Invoice template'] }),
    ),
    pages: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              components: v.array(ComponentSchema),
              height: v.pipe(
                v.number(),
                v.description('Page height in units'),
                v.metadata({ examples: [29.7] }),
              ),
              margins: v.partial(
                v.object({
                  bottom: v.pipe(
                    v.number(),
                    v.description('Page or label margin from bottom'),
                    v.metadata({ examples: [0.5] }),
                  ),
                  right: v.pipe(
                    v.number(),
                    v.description('Page or label margin from right'),
                    v.metadata({ examples: [0.5] }),
                  ),
                }),
              ),
              width: v.pipe(
                v.number(),
                v.description('Page width in units'),
                v.metadata({ examples: [21] }),
              ),
            }),
          ),
        ),
        v.description('Defines page or label size, margins and components on page or label'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of tags assigned to a template'),
        v.metadata({ examples: [['invoice', 'orders']] }),
      ),
    ),
  }),
  v.description('Template configuration'),
)

export type TemplateDefinitionNew = v.InferOutput<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-04-01 12:03:12'] })),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Internal workspace id'),
      v.metadata({ examples: [1] }),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('The unique workspace idenfitifer specified by your application'),
      v.metadata({ examples: ['demo.example@actualreports.com'] }),
    ),
    is_master_workspace: v.pipe(
      v.boolean(),
      v.description('True if a master workspace'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const DocNameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['My document'] }))
export const FormatParamsSchema = v.pipe(
  v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
  v.metadata({ examples: ['pdf'] }),
)
export const OutputParamsSchema = v.pipe(
  v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
  v.metadata({ examples: ['base64'] }),
)
export const TemplateIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [19375] }),
)
export const WorkspaceIdParamsSchema = v.string()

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
      schema: v.partial(
        v.object({
          meta: v.partial(
            v.object({
              'content-type': v.pipe(
                v.string(),
                v.description('Document content type.'),
                v.metadata({ examples: ['application/pdf'] }),
              ),
              display_name: v.pipe(
                v.string(),
                v.description('Document name without the file extension.'),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'] }),
              ),
              encoding: v.pipe(
                v.string(),
                v.description('Document encoding'),
                v.metadata({ examples: ['base64'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                ),
                v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'] }),
              ),
            }),
          ),
          response: v.pipe(
            v.string(),
            v.description(
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            ),
            v.metadata({ examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'] }),
          ),
        }),
      ),
    },
  },
  description: 'Document data',
}
export const EditorUrlResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          response: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
              ],
            }),
          ),
        }),
      ),
    },
  },
  description:
    'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
}
export const Error401Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.pipe(
            v.picklist([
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
            ]),
            v.description('Error description'),
            v.metadata({ examples: ['Authentication failed'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP Error code'),
            v.metadata({ examples: [401] }),
          ),
        }),
      ),
    },
  },
  description: 'Unauthorized',
}
export const Error403Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.pipe(
            v.literal('Your account has exceeded the monthly document generation limit.'),
            v.description('Error description'),
            v.metadata({ examples: ['Access not granted'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP Error code'),
            v.metadata({ examples: [403] }),
          ),
        }),
      ),
    },
  },
  description: 'Forbidden',
}
export const Error404Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.pipe(
            v.picklist([
              'Entity not found',
              'Resource not found',
              'None of the templates is available for the workspace.',
            ]),
            v.description('Error description'),
            v.metadata({ examples: ['Entity not found'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP Error code'),
            v.metadata({ examples: [404] }),
          ),
        }),
      ),
    },
  },
  description: 'Not Found',
}
export const Error422Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.pipe(
            v.picklist([
              'Unable to parse JSON, please check formatting',
              'Required parameter missing',
              'Required parameter missing: template definition not defined',
              'Required parameter missing: template not defined',
            ]),
            v.description('Error description'),
            v.metadata({ examples: ['Incorrect parameter value'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP Error code'),
            v.metadata({ examples: [422] }),
          ),
        }),
      ),
    },
  },
  description: 'Unprocessable Entity',
}
export const Error500Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.pipe(
            v.string(),
            v.description('Error description'),
            v.metadata({ examples: ['Internal error'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP Error code'),
            v.metadata({ examples: [500] }),
          ),
        }),
      ),
    },
  },
  description: 'Internal Server Error',
}
export const ListOfTemplatesResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ response: v.array(TemplateSchema) })) },
  },
  description: 'An array of template objects',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          response: v.partial(
            v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
        }),
      ),
    },
  },
  description: 'The request was successfully executed.',
}
export const TemplateConfigResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ response: TemplateDefinitionSchema })) },
  },
  description: 'Template configuration as JSON object',
}
export const WorkspaceResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ response: WorkspaceSchema })) } },
  description: 'Workspace information',
}

export const getTemplatesHandler = defineHandler({
  response: v.partial(v.object({ response: v.array(TemplateSchema) })),
})

export const postTemplatesHandler = defineHandler({
  json: TemplateDefinitionNewSchema,
  response: v.partial(v.object({ response: TemplateDefinitionSchema })),
})

export const postTemplatesOutputHandler = defineHandler({
  query: v.object({
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
    format: v.pipe(
      v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
      v.metadata({ examples: ['pdf'] }),
    ),
    output: v.pipe(
      v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
      v.metadata({ examples: ['base64'] }),
    ),
  }),
  json: BatchDataSchema,
  response: v.partial(
    v.object({
      meta: v.partial(
        v.object({
          'content-type': v.pipe(
            v.string(),
            v.description('Document content type.'),
            v.metadata({ examples: ['application/pdf'] }),
          ),
          display_name: v.pipe(
            v.string(),
            v.description('Document name without the file extension.'),
            v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'] }),
          ),
          encoding: v.pipe(
            v.string(),
            v.description('Document encoding'),
            v.metadata({ examples: ['base64'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Document name. This value is automatically generated if name attribute is not defined in request.',
            ),
            v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'] }),
          ),
        }),
      ),
      response: v.pipe(
        v.string(),
        v.description(
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        ),
        v.metadata({ examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'] }),
      ),
    }),
  ),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
  }),
  response: v.partial(v.object({ response: TemplateDefinitionSchema })),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
  }),
  json: TemplateDefinitionNewSchema,
  response: v.partial(v.object({ response: TemplateDefinitionSchema })),
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
  }),
  response: v.partial(
    v.object({
      response: v.partial(
        v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
      ),
    }),
  ),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
    name: v.optional(v.string()),
  }),
  response: v.partial(v.object({ response: TemplateDefinitionSchema })),
})

export const postTemplatesTemplateIdEditorHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
    language: v.optional(v.picklist(['en', 'et', 'cs', 'sk', 'ru'])),
  }),
  json: v.pipe(v.object({}), v.metadata({ examples: [{ id: 12312, name: 'Sample Data' }] })),
  response: v.partial(
    v.object({
      response: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
          ],
        }),
      ),
    }),
  ),
})

export const postTemplatesTemplateIdOutputHandler = defineHandler({
  query: v.object({
    templateId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [19375] }),
    ),
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
    format: v.pipe(
      v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
      v.metadata({ examples: ['pdf'] }),
    ),
    output: v.pipe(
      v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
      v.metadata({ examples: ['base64'] }),
    ),
  }),
  json: DataSchema,
  response: v.partial(
    v.object({
      meta: v.partial(
        v.object({
          'content-type': v.pipe(
            v.string(),
            v.description('Document content type.'),
            v.metadata({ examples: ['application/pdf'] }),
          ),
          display_name: v.pipe(
            v.string(),
            v.description('Document name without the file extension.'),
            v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'] }),
          ),
          encoding: v.pipe(
            v.string(),
            v.description('Document encoding'),
            v.metadata({ examples: ['base64'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Document name. This value is automatically generated if name attribute is not defined in request.',
            ),
            v.metadata({ examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'] }),
          ),
        }),
      ),
      response: v.pipe(
        v.string(),
        v.description(
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        ),
        v.metadata({ examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'] }),
      ),
    }),
  ),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  query: v.object({ workspaceId: v.string() }),
  response: v.partial(v.object({ response: WorkspaceSchema })),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  query: v.object({ workspaceId: v.string() }),
  response: v.partial(
    v.object({
      response: v.partial(
        v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
      ),
    }),
  ),
})
