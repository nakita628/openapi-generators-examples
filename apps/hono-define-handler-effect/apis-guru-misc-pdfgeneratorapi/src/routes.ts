import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12312] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sample Data'] })),
})

export type Data = Schema.Schema.Type<typeof DataSchema>

export const BatchDataSchema = Schema.Array(
  Schema.Struct({
    data: Schema.optionalKey(DataSchema),
    template: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Template id',
        jsonSchemaExamples: [52272],
      }),
    ),
  }),
).annotate({
  jsonSchemaExamples: [
    [
      { data: { key: 'value' }, template: 52272 },
      { data: { key2: 'value2' }, template: 52273 },
    ],
  ],
})

export type BatchData = Schema.Schema.Type<typeof BatchDataSchema>

export const ComponentSchema = Schema.Struct({
  cls: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Defines component class/type',
      jsonSchemaExamples: ['labelComponent'],
    }),
  ),
  dataIndex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines data field for Table and Container components which are used to iterate over list of items',
      jsonSchemaExamples: ['line_items'],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Height in units', jsonSchemaExamples: [1] }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Component id',
      jsonSchemaExamples: ['component-12313'],
    }),
  ),
  left: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Position from the page left in units',
      jsonSchemaExamples: [2.5],
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Position from the page top in units',
      jsonSchemaExamples: [4.2],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Component value', jsonSchemaExamples: ['${price}'] }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Width in units', jsonSchemaExamples: [3.5] }),
  ),
  zindex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the rendering order on page. Components with smaller zindex are rendered before',
      jsonSchemaExamples: [102],
    }),
  ),
}).annotate({ description: 'Template component definition' })

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const TemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier',
      jsonSchemaExamples: [24382],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when the template was modified',
      jsonSchemaExamples: ['2017-10-21 11:49:28'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template name',
      jsonSchemaExamples: ['Invoice template'],
    }),
  ),
  owner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the workspace is the owner of the template',
      jsonSchemaExamples: [true],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
}).annotate({ description: 'Template object' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateDefinitionSchema = Schema.Struct({
  dataSettings: Schema.optionalKey(
    Schema.Struct({
      filterBy: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      sortBy: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    }).annotate({ description: 'Defines filter and sort option for root data set.' }),
  ),
  editor: Schema.optionalKey(
    Schema.Struct({
      heightMultiplier: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
    }).annotate({ description: 'Configuration preferences for the editor' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier',
      jsonSchemaExamples: [24382],
    }),
  ),
  isDraft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template is a draft or published.',
      jsonSchemaExamples: [true],
    }),
  ),
  layout: Schema.optionalKey(
    Schema.Struct({
      emptyLabels: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many pages or labels should be empty',
          jsonSchemaExamples: [0],
        }),
      ),
      format: Schema.optionalKey(
        Schema.Literals(['A4', 'letter', 'custom']).annotate({
          description: 'Defines template page size',
          jsonSchemaExamples: ['A4'],
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page height in units', jsonSchemaExamples: [29.7] }),
      ),
      margins: Schema.optionalKey(
        Schema.Struct({
          bottom: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          left: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          right: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          top: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
        }).annotate({ description: 'Page margins in units' }),
      ),
      orientation: Schema.optionalKey(
        Schema.Literals(['portrait', 'landscape']).annotate({
          description: 'Page orientation',
          jsonSchemaExamples: ['portrait'],
        }),
      ),
      repeatLayout: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.Literals(['A4', 'letter', 'custom']).annotate({
                description: 'Defines template page size',
                jsonSchemaExamples: ['A4'],
              }),
            ),
            height: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page height in units',
                jsonSchemaExamples: [29.7],
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page width in units',
                jsonSchemaExamples: [21],
              }),
            ),
          }),
        ).annotate({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        }),
      ),
      rotation: Schema.optionalKey(
        Schema.Literals([0, 90, 180, 270]).annotate({
          description: 'Page rotation in degrees',
          jsonSchemaExamples: [0],
        }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['cm', 'in']).annotate({
          description: 'Measure unit',
          jsonSchemaExamples: ['cm'],
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
      ),
    }).annotate({ description: 'Defines template layout (e.g page format, margins).' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template name',
      jsonSchemaExamples: ['Invoice template'],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        components: Schema.optionalKey(Schema.Array(ComponentSchema)),
        height: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Page height in units',
            jsonSchemaExamples: [29.7],
          }),
        ),
        margins: Schema.optionalKey(
          Schema.Struct({
            bottom: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from bottom',
                jsonSchemaExamples: [0.5],
              }),
            ),
            right: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from right',
                jsonSchemaExamples: [0.5],
              }),
            ),
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
        ),
      }),
    ).annotate({
      description: 'Defines page or label size, margins and components on page or label',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
})

export type TemplateDefinition = Schema.Schema.Type<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = Schema.Struct({
  isDraft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template is a draft or published.',
      jsonSchemaExamples: [true],
    }),
  ),
  layout: Schema.optionalKey(
    Schema.Struct({
      emptyLabels: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Defines how many pages or labels should be empty',
          jsonSchemaExamples: [0],
        }),
      ),
      format: Schema.optionalKey(
        Schema.Literals(['A4', 'letter', 'custom']).annotate({
          description: 'Defines template page size',
          jsonSchemaExamples: ['A4'],
        }),
      ),
      height: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page height in units', jsonSchemaExamples: [29.7] }),
      ),
      margins: Schema.optionalKey(
        Schema.Struct({
          bottom: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          left: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          right: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          top: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
        }).annotate({ description: 'Page margins in units' }),
      ),
      orientation: Schema.optionalKey(
        Schema.Literals(['portrait', 'landscape']).annotate({
          description: 'Page orientation',
          jsonSchemaExamples: ['portrait'],
        }),
      ),
      repeatLayout: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            format: Schema.optionalKey(
              Schema.Literals(['A4', 'letter', 'custom']).annotate({
                description: 'Defines template page size',
                jsonSchemaExamples: ['A4'],
              }),
            ),
            height: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page height in units',
                jsonSchemaExamples: [29.7],
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page width in units',
                jsonSchemaExamples: [21],
              }),
            ),
          }),
        ).annotate({
          description: 'Defines page size if layout is repeated on the page e.g sheet labels',
        }),
      ),
      rotaion: Schema.optionalKey(
        Schema.Literals([0, 90, 180, 270]).annotate({
          description: 'Page rotation in degrees',
          jsonSchemaExamples: [0],
        }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['cm', 'in']).annotate({
          description: 'Measure unit',
          jsonSchemaExamples: ['cm'],
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
      ),
    }).annotate({ description: 'Defines template layout (e.g page format, margins).' }),
  ),
  name: Schema.String.annotate({
    description: 'Template name',
    jsonSchemaExamples: ['Invoice template'],
  }),
  pages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        components: Schema.optionalKey(Schema.Array(ComponentSchema)),
        height: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Page height in units',
            jsonSchemaExamples: [29.7],
          }),
        ),
        margins: Schema.optionalKey(
          Schema.Struct({
            bottom: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from bottom',
                jsonSchemaExamples: [0.5],
              }),
            ),
            right: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Page or label margin from right',
                jsonSchemaExamples: [0.5],
              }),
            ),
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Page width in units', jsonSchemaExamples: [21] }),
        ),
      }),
    ).annotate({
      description: 'Defines page or label size, margins and components on page or label',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags assigned to a template',
      jsonSchemaExamples: [['invoice', 'orders']],
    }),
  ),
}).annotate({ description: 'Template configuration' })

export type TemplateDefinitionNew = Schema.Schema.Type<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-04-01 12:03:12'] }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Internal workspace id',
      jsonSchemaExamples: [1],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique workspace idenfitifer specified by your application',
      jsonSchemaExamples: ['demo.example@actualreports.com'],
    }),
  ),
  is_master_workspace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if a master workspace',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const DocNameParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['My document'] })
export const FormatParamsSchema = Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
  .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
  .annotate({ jsonSchemaExamples: ['pdf'] })
export const OutputParamsSchema = Schema.Literals(['base64', 'url', 'I'])
  .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
  .annotate({ jsonSchemaExamples: ['base64'] })
export const TemplateIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .annotate({ jsonSchemaExamples: [19375] })
export const WorkspaceIdParamsSchema = Schema.String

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
      schema: Schema.Struct({
        meta: Schema.optionalKey(
          Schema.Struct({
            'content-type': Schema.optionalKey(
              Schema.String.annotate({
                description: 'Document content type.',
                jsonSchemaExamples: ['application/pdf'],
              }),
            ),
            display_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Document name without the file extension.',
                jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
              }),
            ),
            encoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Document encoding',
                jsonSchemaExamples: ['base64'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Document name. This value is automatically generated if name attribute is not defined in request.',
                jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
              }),
            ),
          }),
        ),
        response: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
            jsonSchemaExamples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
          }),
        ),
      }),
    },
  },
  description: 'Document data',
}
export const EditorUrlResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        response: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
            ],
          }),
        ),
      }),
    },
  },
  description:
    'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
}
export const Error401Response = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description: 'Error description',
            jsonSchemaExamples: ['Authentication failed'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP Error code',
            jsonSchemaExamples: [401],
          }),
        ),
      }),
    },
  },
  description: 'Unauthorized',
}
export const Error403Response = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literal(
            'Your account has exceeded the monthly document generation limit.',
          ).annotate({
            description: 'Error description',
            jsonSchemaExamples: ['Access not granted'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP Error code',
            jsonSchemaExamples: [403],
          }),
        ),
      }),
    },
  },
  description: 'Forbidden',
}
export const Error404Response = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals([
            'Entity not found',
            'Resource not found',
            'None of the templates is available for the workspace.',
          ]).annotate({
            description: 'Error description',
            jsonSchemaExamples: ['Entity not found'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP Error code',
            jsonSchemaExamples: [404],
          }),
        ),
      }),
    },
  },
  description: 'Not Found',
}
export const Error422Response = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals([
            'Unable to parse JSON, please check formatting',
            'Required parameter missing',
            'Required parameter missing: template definition not defined',
            'Required parameter missing: template not defined',
          ]).annotate({
            description: 'Error description',
            jsonSchemaExamples: ['Incorrect parameter value'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP Error code',
            jsonSchemaExamples: [422],
          }),
        ),
      }),
    },
  },
  description: 'Unprocessable Entity',
}
export const Error500Response = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error description',
            jsonSchemaExamples: ['Internal error'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP Error code',
            jsonSchemaExamples: [500],
          }),
        ),
      }),
    },
  },
  description: 'Internal Server Error',
}
export const ListOfTemplatesResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ response: Schema.optionalKey(Schema.Array(TemplateSchema)) }),
    },
  },
  description: 'An array of template objects',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        response: Schema.optionalKey(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      }),
    },
  },
  description: 'The request was successfully executed.',
}
export const TemplateConfigResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
    },
  },
  description: 'Template configuration as JSON object',
}
export const WorkspaceResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ response: Schema.optionalKey(WorkspaceSchema) }),
    },
  },
  description: 'Workspace information',
}

export const getTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(Schema.Array(TemplateSchema)) }),
  ),
})

export const postTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TemplateDefinitionNewSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
  ),
})

export const postTemplatesOutputHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
      format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
        .annotate({ jsonSchemaExamples: ['pdf'] }),
      output: Schema.Literals(['base64', 'url', 'I'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
        .annotate({ jsonSchemaExamples: ['base64'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchDataSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      meta: Schema.optionalKey(
        Schema.Struct({
          'content-type': Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document content type.',
              jsonSchemaExamples: ['application/pdf'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document name without the file extension.',
              jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document encoding',
              jsonSchemaExamples: ['base64'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Document name. This value is automatically generated if name attribute is not defined in request.',
              jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
            }),
          ),
        }),
      ),
      response: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
          jsonSchemaExamples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
        }),
      ),
    }),
  ),
})

export const getTemplatesTemplateIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
  ),
})

export const putTemplatesTemplateIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateDefinitionNewSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
  ),
})

export const deleteTemplatesTemplateIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    }),
  ),
})

export const postTemplatesTemplateIdCopyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(TemplateDefinitionSchema) }),
  ),
})

export const postTemplatesTemplateIdEditorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
      language: Schema.optionalKey(Schema.Literals(['en', 'et', 'cs', 'sk', 'ru'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ id: 12312, name: 'Sample Data' }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
          ],
        }),
      ),
    }),
  ),
})

export const postTemplatesTemplateIdOutputHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [19375] }),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
      format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
        .annotate({ jsonSchemaExamples: ['pdf'] }),
      output: Schema.Literals(['base64', 'url', 'I'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
        .annotate({ jsonSchemaExamples: ['base64'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DataSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      meta: Schema.optionalKey(
        Schema.Struct({
          'content-type': Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document content type.',
              jsonSchemaExamples: ['application/pdf'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document name without the file extension.',
              jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Document encoding',
              jsonSchemaExamples: ['base64'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Document name. This value is automatically generated if name attribute is not defined in request.',
              jsonSchemaExamples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
            }),
          ),
        }),
      ),
      response: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
          jsonSchemaExamples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
        }),
      ),
    }),
  ),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ response: Schema.optionalKey(WorkspaceSchema) }),
  ),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    }),
  ),
})
