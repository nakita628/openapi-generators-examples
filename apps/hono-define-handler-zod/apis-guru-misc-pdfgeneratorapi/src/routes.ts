import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DataSchema = z.object({
  id: z
    .int()
    .meta({ examples: [12312] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Data'] })
    .exactOptional(),
})

export type Data = z.infer<typeof DataSchema>

export const BatchDataSchema = z
  .array(
    z.object({
      data: DataSchema.exactOptional(),
      template: z
        .int()
        .meta({ description: 'Template id', examples: [52272] })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      [
        { data: { key: 'value' }, template: 52272 },
        { data: { key2: 'value2' }, template: 52273 },
      ],
    ],
  })

export type BatchData = z.infer<typeof BatchDataSchema>

export const ComponentSchema = z
  .object({
    cls: z
      .enum([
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
      ])
      .meta({ description: 'Defines component class/type', examples: ['labelComponent'] })
      .exactOptional(),
    dataIndex: z
      .string()
      .meta({
        description:
          'Defines data field for Table and Container components which are used to iterate over list of items',
        examples: ['line_items'],
      })
      .exactOptional(),
    height: z
      .number()
      .meta({ description: 'Height in units', examples: [1] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Component id', examples: ['component-12313'] })
      .exactOptional(),
    left: z
      .number()
      .meta({ description: 'Position from the page left in units', examples: [2.5] })
      .exactOptional(),
    top: z
      .number()
      .meta({ description: 'Position from the page top in units', examples: [4.2] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Component value', examples: ['${price}'] })
      .exactOptional(),
    width: z
      .number()
      .meta({ description: 'Width in units', examples: [3.5] })
      .exactOptional(),
    zindex: z
      .int()
      .meta({
        description:
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
        examples: [102],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template component definition' })

export type Component = z.infer<typeof ComponentSchema>

export const TemplateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Unique identifier', examples: [24382] })
      .exactOptional(),
    modified: z
      .string()
      .meta({
        description: 'Timestamp when the template was modified',
        examples: ['2017-10-21 11:49:28'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Template name', examples: ['Invoice template'] })
      .exactOptional(),
    owner: z
      .boolean()
      .meta({
        description: 'Indicates if the workspace is the owner of the template',
        examples: [true],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template object' })

export type Template = z.infer<typeof TemplateSchema>

export const TemplateDefinitionSchema = z.object({
  dataSettings: z
    .object({
      filterBy: z.array(z.object({})).exactOptional(),
      sortBy: z.array(z.object({})).exactOptional(),
    })
    .meta({ description: 'Defines filter and sort option for root data set.' })
    .exactOptional(),
  editor: z
    .object({
      heightMultiplier: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
    })
    .meta({ description: 'Configuration preferences for the editor' })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'Unique identifier', examples: [24382] })
    .exactOptional(),
  isDraft: z
    .boolean()
    .meta({ description: 'Indicates if the template is a draft or published.', examples: [true] })
    .exactOptional(),
  layout: z
    .object({
      emptyLabels: z
        .int()
        .meta({ description: 'Defines how many pages or labels should be empty', examples: [0] })
        .exactOptional(),
      format: z
        .enum(['A4', 'letter', 'custom'])
        .meta({ description: 'Defines template page size', examples: ['A4'] })
        .exactOptional(),
      height: z
        .number()
        .meta({ description: 'Page height in units', examples: [29.7] })
        .exactOptional(),
      margins: z
        .object({
          bottom: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          left: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          right: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
          top: z
            .number()
            .meta({ examples: [0.5] })
            .exactOptional(),
        })
        .meta({ description: 'Page margins in units' })
        .exactOptional(),
      orientation: z
        .enum(['portrait', 'landscape'])
        .meta({ description: 'Page orientation', examples: ['portrait'] })
        .exactOptional(),
      repeatLayout: z
        .object({
          format: z
            .enum(['A4', 'letter', 'custom'])
            .meta({ description: 'Defines template page size', examples: ['A4'] })
            .exactOptional(),
          height: z
            .number()
            .meta({ description: 'Page height in units', examples: [29.7] })
            .exactOptional(),
          width: z
            .number()
            .meta({ description: 'Page width in units', examples: [21] })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        })
        .exactOptional(),
      rotation: z
        .union([z.literal(0), z.literal(90), z.literal(180), z.literal(270)])
        .meta({ description: 'Page rotation in degrees', examples: [0] })
        .exactOptional(),
      unit: z
        .enum(['cm', 'in'])
        .meta({ description: 'Measure unit', examples: ['cm'] })
        .exactOptional(),
      width: z
        .number()
        .meta({ description: 'Page width in units', examples: [21] })
        .exactOptional(),
    })
    .meta({ description: 'Defines template layout (e.g page format, margins).' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Template name', examples: ['Invoice template'] })
    .exactOptional(),
  pages: z
    .array(
      z.object({
        components: z.array(ComponentSchema).exactOptional(),
        height: z
          .number()
          .meta({ description: 'Page height in units', examples: [29.7] })
          .exactOptional(),
        margins: z
          .object({
            bottom: z
              .number()
              .meta({ description: 'Page or label margin from bottom', examples: [0.5] })
              .exactOptional(),
            right: z
              .number()
              .meta({ description: 'Page or label margin from right', examples: [0.5] })
              .exactOptional(),
          })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'Page width in units', examples: [21] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Defines page or label size, margins and components on page or label' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'A list of tags assigned to a template',
      examples: [['invoice', 'orders']],
    })
    .exactOptional(),
})

export type TemplateDefinition = z.infer<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = z
  .object({
    isDraft: z
      .boolean()
      .meta({ description: 'Indicates if the template is a draft or published.', examples: [true] })
      .exactOptional(),
    layout: z
      .object({
        emptyLabels: z
          .int()
          .meta({ description: 'Defines how many pages or labels should be empty', examples: [0] })
          .exactOptional(),
        format: z
          .enum(['A4', 'letter', 'custom'])
          .meta({ description: 'Defines template page size', examples: ['A4'] })
          .exactOptional(),
        height: z
          .number()
          .meta({ description: 'Page height in units', examples: [29.7] })
          .exactOptional(),
        margins: z
          .object({
            bottom: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            left: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            right: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
            top: z
              .number()
              .meta({ examples: [0.5] })
              .exactOptional(),
          })
          .meta({ description: 'Page margins in units' })
          .exactOptional(),
        orientation: z
          .enum(['portrait', 'landscape'])
          .meta({ description: 'Page orientation', examples: ['portrait'] })
          .exactOptional(),
        repeatLayout: z
          .object({
            format: z
              .enum(['A4', 'letter', 'custom'])
              .meta({ description: 'Defines template page size', examples: ['A4'] })
              .exactOptional(),
            height: z
              .number()
              .meta({ description: 'Page height in units', examples: [29.7] })
              .exactOptional(),
            width: z
              .number()
              .meta({ description: 'Page width in units', examples: [21] })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description: 'Defines page size if layout is repeated on the page e.g sheet labels',
          })
          .exactOptional(),
        rotaion: z
          .union([z.literal(0), z.literal(90), z.literal(180), z.literal(270)])
          .meta({ description: 'Page rotation in degrees', examples: [0] })
          .exactOptional(),
        unit: z
          .enum(['cm', 'in'])
          .meta({ description: 'Measure unit', examples: ['cm'] })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'Page width in units', examples: [21] })
          .exactOptional(),
      })
      .meta({ description: 'Defines template layout (e.g page format, margins).' })
      .exactOptional(),
    name: z.string().meta({ description: 'Template name', examples: ['Invoice template'] }),
    pages: z
      .array(
        z.object({
          components: z.array(ComponentSchema).exactOptional(),
          height: z
            .number()
            .meta({ description: 'Page height in units', examples: [29.7] })
            .exactOptional(),
          margins: z
            .object({
              bottom: z
                .number()
                .meta({ description: 'Page or label margin from bottom', examples: [0.5] })
                .exactOptional(),
              right: z
                .number()
                .meta({ description: 'Page or label margin from right', examples: [0.5] })
                .exactOptional(),
            })
            .exactOptional(),
          width: z
            .number()
            .meta({ description: 'Page width in units', examples: [21] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Defines page or label size, margins and components on page or label' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Template configuration' })

export type TemplateDefinitionNew = z.infer<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = z.object({
  created_at: z
    .string()
    .meta({ examples: ['2020-04-01 12:03:12'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'Internal workspace id', examples: [1] })
    .exactOptional(),
  identifier: z
    .string()
    .meta({
      description: 'The unique workspace idenfitifer specified by your application',
      examples: ['demo.example@actualreports.com'],
    })
    .exactOptional(),
  is_master_workspace: z
    .boolean()
    .meta({ description: 'True if a master workspace', examples: [false] })
    .exactOptional(),
})

export type Workspace = z.infer<typeof WorkspaceSchema>

export const DocNameParamsSchema = z.string().meta({ examples: ['My document'] })
export const FormatParamsSchema = z
  .enum(['pdf', 'html', 'zip', 'xlsx'])
  .default('pdf')
  .meta({ examples: ['pdf'] })
export const OutputParamsSchema = z
  .enum(['base64', 'url', 'I'])
  .default('base64')
  .meta({ examples: ['base64'] })
export const TemplateIdParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [19375] })
export const WorkspaceIdParamsSchema = z.string()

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
      schema: z.object({
        meta: z
          .object({
            'content-type': z
              .string()
              .meta({ description: 'Document content type.', examples: ['application/pdf'] })
              .exactOptional(),
            display_name: z
              .string()
              .meta({
                description: 'Document name without the file extension.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
              })
              .exactOptional(),
            encoding: z
              .string()
              .meta({ description: 'Document encoding', examples: ['base64'] })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        response: z
          .string()
          .meta({
            description:
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Document data',
}
export const EditorUrlResponse = {
  content: {
    'application/json': {
      schema: z.object({
        response: z
          .string()
          .meta({
            examples: [
              'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
            ],
          })
          .exactOptional(),
      }),
    },
  },
  description:
    'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
}
export const Error401Response = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .enum([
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
          ])
          .meta({ description: 'Error description', examples: ['Authentication failed'] })
          .exactOptional(),
        status: z
          .int()
          .meta({ description: 'HTTP Error code', examples: [401] })
          .exactOptional(),
      }),
    },
  },
  description: 'Unauthorized',
}
export const Error403Response = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .literal('Your account has exceeded the monthly document generation limit.')
          .meta({ description: 'Error description', examples: ['Access not granted'] })
          .exactOptional(),
        status: z
          .int()
          .meta({ description: 'HTTP Error code', examples: [403] })
          .exactOptional(),
      }),
    },
  },
  description: 'Forbidden',
}
export const Error404Response = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .enum([
            'Entity not found',
            'Resource not found',
            'None of the templates is available for the workspace.',
          ])
          .meta({ description: 'Error description', examples: ['Entity not found'] })
          .exactOptional(),
        status: z
          .int()
          .meta({ description: 'HTTP Error code', examples: [404] })
          .exactOptional(),
      }),
    },
  },
  description: 'Not Found',
}
export const Error422Response = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .enum([
            'Unable to parse JSON, please check formatting',
            'Required parameter missing',
            'Required parameter missing: template definition not defined',
            'Required parameter missing: template not defined',
          ])
          .meta({ description: 'Error description', examples: ['Incorrect parameter value'] })
          .exactOptional(),
        status: z
          .int()
          .meta({ description: 'HTTP Error code', examples: [422] })
          .exactOptional(),
      }),
    },
  },
  description: 'Unprocessable Entity',
}
export const Error500Response = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .string()
          .meta({ description: 'Error description', examples: ['Internal error'] })
          .exactOptional(),
        status: z
          .int()
          .meta({ description: 'HTTP Error code', examples: [500] })
          .exactOptional(),
      }),
    },
  },
  description: 'Internal Server Error',
}
export const ListOfTemplatesResponse = {
  content: {
    'application/json': { schema: z.object({ response: z.array(TemplateSchema).exactOptional() }) },
  },
  description: 'An array of template objects',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: z.object({
        response: z
          .object({
            success: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
  description: 'The request was successfully executed.',
}
export const TemplateConfigResponse = {
  content: {
    'application/json': {
      schema: z.object({ response: TemplateDefinitionSchema.exactOptional() }),
    },
  },
  description: 'Template configuration as JSON object',
}
export const WorkspaceResponse = {
  content: {
    'application/json': { schema: z.object({ response: WorkspaceSchema.exactOptional() }) },
  },
  description: 'Workspace information',
}

export const getTemplatesHandler = defineHandler({
  response: z.object({ response: z.array(TemplateSchema).exactOptional() }),
})

export const postTemplatesHandler = defineHandler({
  json: TemplateDefinitionNewSchema,
  response: z.object({ response: TemplateDefinitionSchema.exactOptional() }),
})

export const postTemplatesOutputHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['My document'] })
      .exactOptional(),
    format: z
      .enum(['pdf', 'html', 'zip', 'xlsx'])
      .default('pdf')
      .meta({ examples: ['pdf'] })
      .exactOptional(),
    output: z
      .enum(['base64', 'url', 'I'])
      .default('base64')
      .meta({ examples: ['base64'] })
      .exactOptional(),
  }),
  json: BatchDataSchema,
  response: z.object({
    meta: z
      .object({
        'content-type': z
          .string()
          .meta({ description: 'Document content type.', examples: ['application/pdf'] })
          .exactOptional(),
        display_name: z
          .string()
          .meta({
            description: 'Document name without the file extension.',
            examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
          })
          .exactOptional(),
        encoding: z
          .string()
          .meta({ description: 'Document encoding', examples: ['base64'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Document name. This value is automatically generated if name attribute is not defined in request.',
            examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    response: z
      .string()
      .meta({
        description:
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
      })
      .exactOptional(),
  }),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
  }),
  response: z.object({ response: TemplateDefinitionSchema.exactOptional() }),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
  }),
  json: TemplateDefinitionNewSchema,
  response: z.object({ response: TemplateDefinitionSchema.exactOptional() }),
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
  }),
  response: z.object({
    response: z
      .object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
    name: z.string().exactOptional(),
  }),
  response: z.object({ response: TemplateDefinitionSchema.exactOptional() }),
})

export const postTemplatesTemplateIdEditorHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
    language: z.enum(['en', 'et', 'cs', 'sk', 'ru']).exactOptional(),
  }),
  json: z.object({}).meta({ examples: [{ id: 12312, name: 'Sample Data' }] }),
  response: z.object({
    response: z
      .string()
      .meta({
        examples: ['https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf'],
      })
      .exactOptional(),
  }),
})

export const postTemplatesTemplateIdOutputHandler = defineHandler({
  query: z.object({
    templateId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [19375] }),
    name: z
      .string()
      .meta({ examples: ['My document'] })
      .exactOptional(),
    format: z
      .enum(['pdf', 'html', 'zip', 'xlsx'])
      .default('pdf')
      .meta({ examples: ['pdf'] })
      .exactOptional(),
    output: z
      .enum(['base64', 'url', 'I'])
      .default('base64')
      .meta({ examples: ['base64'] })
      .exactOptional(),
  }),
  json: DataSchema,
  response: z.object({
    meta: z
      .object({
        'content-type': z
          .string()
          .meta({ description: 'Document content type.', examples: ['application/pdf'] })
          .exactOptional(),
        display_name: z
          .string()
          .meta({
            description: 'Document name without the file extension.',
            examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
          })
          .exactOptional(),
        encoding: z
          .string()
          .meta({ description: 'Document encoding', examples: ['base64'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Document name. This value is automatically generated if name attribute is not defined in request.',
            examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    response: z
      .string()
      .meta({
        description:
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
      })
      .exactOptional(),
  }),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  query: z.object({ workspaceId: z.string() }),
  response: z.object({ response: WorkspaceSchema.exactOptional() }),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  query: z.object({ workspaceId: z.string() }),
  response: z.object({
    response: z
      .object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})
