import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const DataSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [12312] })),
    name: Type.Optional(Type.String({ examples: ['Sample Data'] })),
  },
  { ref: 'Data' },
)

export type Data = Static<typeof DataSchema>

export const BatchDataSchema = Type.Array(
  Type.Object({
    data: Type.Optional(DataSchema),
    template: Type.Optional(Type.Integer({ description: 'Template id', examples: [52272] })),
  }),
  {
    ref: 'BatchData',
    examples: [
      [
        { data: { key: 'value' }, template: 52272 },
        { data: { key2: 'value2' }, template: 52273 },
      ],
    ],
  },
)

export type BatchData = Static<typeof BatchDataSchema>

export const ComponentSchema = Type.Object(
  {
    cls: Type.Optional(
      Type.Union(
        [
          Type.Literal('labelComponent'),
          Type.Literal('numberComponent'),
          Type.Literal('textComponent'),
          Type.Literal('imageComponent'),
          Type.Literal('dateComponent'),
          Type.Literal('hlineComponent'),
          Type.Literal('vlineComponent'),
          Type.Literal('tableComponent'),
          Type.Literal('compositeComponent'),
          Type.Literal('barcodeComponent'),
          Type.Literal('qrcodeComponent'),
          Type.Literal('chartComponent'),
          Type.Literal('rectangleComponent'),
          Type.Literal('headerComponent'),
          Type.Literal('footerComponent'),
          Type.Literal('checkboxComponent'),
          Type.Literal('radioComponent'),
        ],
        { description: 'Defines component class/type', examples: ['labelComponent'] },
      ),
    ),
    dataIndex: Type.Optional(
      Type.String({
        description:
          'Defines data field for Table and Container components which are used to iterate over list of items',
        examples: ['line_items'],
      }),
    ),
    height: Type.Optional(Type.Number({ description: 'Height in units', examples: [1] })),
    id: Type.Optional(Type.String({ description: 'Component id', examples: ['component-12313'] })),
    left: Type.Optional(
      Type.Number({ description: 'Position from the page left in units', examples: [2.5] }),
    ),
    top: Type.Optional(
      Type.Number({ description: 'Position from the page top in units', examples: [4.2] }),
    ),
    value: Type.Optional(Type.String({ description: 'Component value', examples: ['${price}'] })),
    width: Type.Optional(Type.Number({ description: 'Width in units', examples: [3.5] })),
    zindex: Type.Optional(
      Type.Integer({
        description:
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
        examples: [102],
      }),
    ),
  },
  { ref: 'Component', description: 'Template component definition' },
)

export type Component = Static<typeof ComponentSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier', examples: [24382] })),
    modified: Type.Optional(
      Type.String({
        description: 'Timestamp when the template was modified',
        examples: ['2017-10-21 11:49:28'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Template name', examples: ['Invoice template'] }),
    ),
    owner: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the workspace is the owner of the template',
        examples: [true],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      }),
    ),
  },
  { ref: 'Template', description: 'Template object' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateDefinitionSchema = Type.Object(
  {
    dataSettings: Type.Optional(
      Type.Object(
        {
          filterBy: Type.Optional(Type.Array(Type.Object({}))),
          sortBy: Type.Optional(Type.Array(Type.Object({}))),
        },
        { description: 'Defines filter and sort option for root data set.' },
      ),
    ),
    editor: Type.Optional(
      Type.Object(
        { heightMultiplier: Type.Optional(Type.Number({ examples: [2] })) },
        { description: 'Configuration preferences for the editor' },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'Unique identifier', examples: [24382] })),
    isDraft: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the template is a draft or published.',
        examples: [true],
      }),
    ),
    layout: Type.Optional(
      Type.Object(
        {
          emptyLabels: Type.Optional(
            Type.Integer({
              description: 'Defines how many pages or labels should be empty',
              examples: [0],
            }),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('A4'), Type.Literal('letter'), Type.Literal('custom')], {
              description: 'Defines template page size',
              examples: ['A4'],
            }),
          ),
          height: Type.Optional(
            Type.Number({ description: 'Page height in units', examples: [29.7] }),
          ),
          margins: Type.Optional(
            Type.Object(
              {
                bottom: Type.Optional(Type.Number({ examples: [0.5] })),
                left: Type.Optional(Type.Number({ examples: [0.5] })),
                right: Type.Optional(Type.Number({ examples: [0.5] })),
                top: Type.Optional(Type.Number({ examples: [0.5] })),
              },
              { description: 'Page margins in units' },
            ),
          ),
          orientation: Type.Optional(
            Type.Union([Type.Literal('portrait'), Type.Literal('landscape')], {
              description: 'Page orientation',
              examples: ['portrait'],
            }),
          ),
          repeatLayout: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  format: Type.Optional(
                    Type.Union(
                      [Type.Literal('A4'), Type.Literal('letter'), Type.Literal('custom')],
                      { description: 'Defines template page size', examples: ['A4'] },
                    ),
                  ),
                  height: Type.Optional(
                    Type.Number({ description: 'Page height in units', examples: [29.7] }),
                  ),
                  width: Type.Optional(
                    Type.Number({ description: 'Page width in units', examples: [21] }),
                  ),
                },
                {
                  description:
                    'Defines page size if layout is repeated on the page e.g sheet labels',
                },
              ),
              Type.Null(),
            ]),
          ),
          rotation: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(90), Type.Literal(180), Type.Literal(270)], {
              description: 'Page rotation in degrees',
              examples: [0],
            }),
          ),
          unit: Type.Optional(
            Type.Union([Type.Literal('cm'), Type.Literal('in')], {
              description: 'Measure unit',
              examples: ['cm'],
            }),
          ),
          width: Type.Optional(Type.Number({ description: 'Page width in units', examples: [21] })),
        },
        { description: 'Defines template layout (e.g page format, margins).' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'Template name', examples: ['Invoice template'] }),
    ),
    pages: Type.Optional(
      Type.Array(
        Type.Object({
          components: Type.Optional(Type.Array(ComponentSchema)),
          height: Type.Optional(
            Type.Number({ description: 'Page height in units', examples: [29.7] }),
          ),
          margins: Type.Optional(
            Type.Object({
              bottom: Type.Optional(
                Type.Number({ description: 'Page or label margin from bottom', examples: [0.5] }),
              ),
              right: Type.Optional(
                Type.Number({ description: 'Page or label margin from right', examples: [0.5] }),
              ),
            }),
          ),
          width: Type.Optional(Type.Number({ description: 'Page width in units', examples: [21] })),
        }),
        { description: 'Defines page or label size, margins and components on page or label' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      }),
    ),
  },
  { ref: 'TemplateDefinition' },
)

export type TemplateDefinition = Static<typeof TemplateDefinitionSchema>

export const TemplateDefinitionNewSchema = Type.Object(
  {
    isDraft: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the template is a draft or published.',
        examples: [true],
      }),
    ),
    layout: Type.Optional(
      Type.Object(
        {
          emptyLabels: Type.Optional(
            Type.Integer({
              description: 'Defines how many pages or labels should be empty',
              examples: [0],
            }),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('A4'), Type.Literal('letter'), Type.Literal('custom')], {
              description: 'Defines template page size',
              examples: ['A4'],
            }),
          ),
          height: Type.Optional(
            Type.Number({ description: 'Page height in units', examples: [29.7] }),
          ),
          margins: Type.Optional(
            Type.Object(
              {
                bottom: Type.Optional(Type.Number({ examples: [0.5] })),
                left: Type.Optional(Type.Number({ examples: [0.5] })),
                right: Type.Optional(Type.Number({ examples: [0.5] })),
                top: Type.Optional(Type.Number({ examples: [0.5] })),
              },
              { description: 'Page margins in units' },
            ),
          ),
          orientation: Type.Optional(
            Type.Union([Type.Literal('portrait'), Type.Literal('landscape')], {
              description: 'Page orientation',
              examples: ['portrait'],
            }),
          ),
          repeatLayout: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  format: Type.Optional(
                    Type.Union(
                      [Type.Literal('A4'), Type.Literal('letter'), Type.Literal('custom')],
                      { description: 'Defines template page size', examples: ['A4'] },
                    ),
                  ),
                  height: Type.Optional(
                    Type.Number({ description: 'Page height in units', examples: [29.7] }),
                  ),
                  width: Type.Optional(
                    Type.Number({ description: 'Page width in units', examples: [21] }),
                  ),
                },
                {
                  description:
                    'Defines page size if layout is repeated on the page e.g sheet labels',
                },
              ),
              Type.Null(),
            ]),
          ),
          rotaion: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(90), Type.Literal(180), Type.Literal(270)], {
              description: 'Page rotation in degrees',
              examples: [0],
            }),
          ),
          unit: Type.Optional(
            Type.Union([Type.Literal('cm'), Type.Literal('in')], {
              description: 'Measure unit',
              examples: ['cm'],
            }),
          ),
          width: Type.Optional(Type.Number({ description: 'Page width in units', examples: [21] })),
        },
        { description: 'Defines template layout (e.g page format, margins).' },
      ),
    ),
    name: Type.String({ description: 'Template name', examples: ['Invoice template'] }),
    pages: Type.Optional(
      Type.Array(
        Type.Object({
          components: Type.Optional(Type.Array(ComponentSchema)),
          height: Type.Optional(
            Type.Number({ description: 'Page height in units', examples: [29.7] }),
          ),
          margins: Type.Optional(
            Type.Object({
              bottom: Type.Optional(
                Type.Number({ description: 'Page or label margin from bottom', examples: [0.5] }),
              ),
              right: Type.Optional(
                Type.Number({ description: 'Page or label margin from right', examples: [0.5] }),
              ),
            }),
          ),
          width: Type.Optional(Type.Number({ description: 'Page width in units', examples: [21] })),
        }),
        { description: 'Defines page or label size, margins and components on page or label' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of tags assigned to a template',
        examples: [['invoice', 'orders']],
      }),
    ),
  },
  { ref: 'TemplateDefinitionNew', description: 'Template configuration' },
)

export type TemplateDefinitionNew = Static<typeof TemplateDefinitionNewSchema>

export const WorkspaceSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ examples: ['2020-04-01 12:03:12'] })),
    id: Type.Optional(Type.Integer({ description: 'Internal workspace id', examples: [1] })),
    identifier: Type.Optional(
      Type.String({
        description: 'The unique workspace idenfitifer specified by your application',
        examples: ['demo.example@actualreports.com'],
      }),
    ),
    is_master_workspace: Type.Optional(
      Type.Boolean({ description: 'True if a master workspace', examples: [false] }),
    ),
  },
  { ref: 'Workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const DocNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['My document'] })),
)
export const FormatParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [Type.Literal('pdf'), Type.Literal('html'), Type.Literal('zip'), Type.Literal('xlsx')],
        { examples: ['pdf'], default: 'pdf' },
      ),
    ),
  ),
)
export const OutputParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('base64'), Type.Literal('url'), Type.Literal('I')], {
        examples: ['base64'],
        default: 'base64',
      }),
    ),
  ),
)
export const TemplateIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WorkspaceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            meta: Type.Optional(
              Type.Object({
                'content-type': Type.Optional(
                  Type.String({
                    description: 'Document content type.',
                    examples: ['application/pdf'],
                  }),
                ),
                display_name: Type.Optional(
                  Type.String({
                    description: 'Document name without the file extension.',
                    examples: ['a2bd25b8921f3dc7a440fd7f427f90a4'],
                  }),
                ),
                encoding: Type.Optional(
                  Type.String({ description: 'Document encoding', examples: ['base64'] }),
                ),
                name: Type.Optional(
                  Type.String({
                    description:
                      'Document name. This value is automatically generated if name attribute is not defined in request.',
                    examples: ['a2bd25b8921f3dc7a440fd7f427f90a4.pdf'],
                  }),
                ),
              }),
            ),
            response: Type.Optional(
              Type.String({
                description:
                  'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
                examples: ['JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Document data',
}
export const EditorUrlResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            response: Type.Optional(
              Type.String({
                examples: [
                  'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
                ],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Returns an URL which you can use to redirect your user to the editor or use as iframe source',
}
export const Error401Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Authentication failed: request expired'),
                  Type.Literal('Authentication failed: signature or secret missing'),
                  Type.Literal('Authentication failed: workspace missing'),
                  Type.Literal('Authentication failed: key missing'),
                  Type.Literal("Authentication failed: property 'iss' (issuer) missing in JWT"),
                  Type.Literal("Authentication failed: property 'sub' (subject) missing in JWT"),
                  Type.Literal(
                    "Authentication failed: property 'exp' (expiration time) missing in JWT",
                  ),
                  Type.Literal("Authentication failed: invalid 'iss' (issuer)"),
                  Type.Literal('Authentication failed: incorrect signature'),
                  Type.Literal('Authentication failed'),
                ],
                { description: 'Error description', examples: ['Authentication failed'] },
              ),
            ),
            status: Type.Optional(
              Type.Integer({ description: 'HTTP Error code', examples: [401] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Unauthorized',
}
export const Error403Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Literal('Your account has exceeded the monthly document generation limit.', {
                description: 'Error description',
                examples: ['Access not granted'],
              }),
            ),
            status: Type.Optional(
              Type.Integer({ description: 'HTTP Error code', examples: [403] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Forbidden',
}
export const Error404Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Entity not found'),
                  Type.Literal('Resource not found'),
                  Type.Literal('None of the templates is available for the workspace.'),
                ],
                { description: 'Error description', examples: ['Entity not found'] },
              ),
            ),
            status: Type.Optional(
              Type.Integer({ description: 'HTTP Error code', examples: [404] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Not Found',
}
export const Error422Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Unable to parse JSON, please check formatting'),
                  Type.Literal('Required parameter missing'),
                  Type.Literal('Required parameter missing: template definition not defined'),
                  Type.Literal('Required parameter missing: template not defined'),
                ],
                { description: 'Error description', examples: ['Incorrect parameter value'] },
              ),
            ),
            status: Type.Optional(
              Type.Integer({ description: 'HTTP Error code', examples: [422] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Unprocessable Entity',
}
export const Error500Response = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.String({ description: 'Error description', examples: ['Internal error'] }),
            ),
            status: Type.Optional(
              Type.Integer({ description: 'HTTP Error code', examples: [500] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Internal Server Error',
}
export const ListOfTemplatesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ response: Type.Optional(Type.Array(TemplateSchema)) })),
      ),
    },
  },
  description: 'An array of template objects',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            response: Type.Optional(
              Type.Object({ success: Type.Optional(Type.Boolean({ examples: [true] })) }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'The request was successfully executed.',
}
export const TemplateConfigResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ response: Type.Optional(TemplateDefinitionSchema) })),
      ),
    },
  },
  description: 'Template configuration as JSON object',
}
export const WorkspaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ response: Type.Optional(WorkspaceSchema) })),
      ),
    },
  },
  description: 'Workspace information',
}
