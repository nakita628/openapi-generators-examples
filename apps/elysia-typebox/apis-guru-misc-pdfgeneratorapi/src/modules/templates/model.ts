import { t, type UnwrapSchema } from 'elysia'
import { TemplateSchema, TemplateDefinitionSchema } from '../../components/schemas'

export const TemplatesModel = {
  getTemplatesResponse200: t.Object({ response: t.Optional(t.Array(TemplateSchema)) }),
  getTemplatesResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  getTemplatesResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  getTemplatesResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  getTemplatesResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  getTemplatesResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  createTemplateResponse200: t.Object({ response: t.Optional(TemplateDefinitionSchema) }),
  createTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  createTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  createTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  createTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  createTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplatesQuery: t.Object({
    name: t.Optional(t.String({ example: 'My document' })),
    format: t.Optional(
      t.UnionEnum(['pdf', 'html', 'zip', 'xlsx'], { example: 'pdf', default: 'pdf' }),
    ),
    output: t.Optional(
      t.UnionEnum(['base64', 'url', 'I'], { example: 'base64', default: 'base64' }),
    ),
  }),
  mergeTemplatesResponse200: t.Object({
    meta: t.Optional(
      t.Object({
        'content-type': t.Optional(
          t.String({ example: 'application/pdf', description: 'Document content type.' }),
        ),
        display_name: t.Optional(
          t.String({
            example: 'a2bd25b8921f3dc7a440fd7f427f90a4',
            description: 'Document name without the file extension.',
          }),
        ),
        encoding: t.Optional(t.String({ example: 'base64', description: 'Document encoding' })),
        name: t.Optional(
          t.String({
            example: 'a2bd25b8921f3dc7a440fd7f427f90a4.pdf',
            description:
              'Document name. This value is automatically generated if name attribute is not defined in request.',
          }),
        ),
      }),
    ),
    response: t.Optional(
      t.String({
        example: 'JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...',
        description:
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      }),
    ),
  }),
  mergeTemplatesResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplatesResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplatesResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplatesResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplatesResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  getTemplateQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
  }),
  getTemplateResponse200: t.Object({ response: t.Optional(TemplateDefinitionSchema) }),
  getTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  getTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  getTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  getTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  getTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  updateTemplateQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
  }),
  updateTemplateResponse200: t.Object({ response: t.Optional(TemplateDefinitionSchema) }),
  updateTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  updateTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  updateTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  updateTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  updateTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  deleteTemplateQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
  }),
  deleteTemplateResponse200: t.Object({
    response: t.Optional(t.Object({ success: t.Optional(t.Boolean({ example: true })) })),
  }),
  deleteTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  deleteTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  deleteTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  deleteTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  deleteTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  copyTemplateQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
    name: t.Optional(t.String()),
  }),
  copyTemplateResponse200: t.Object({ response: t.Optional(TemplateDefinitionSchema) }),
  copyTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  copyTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  copyTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  copyTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  copyTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  getEditorUrlQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
    language: t.Optional(t.UnionEnum(['en', 'et', 'cs', 'sk', 'ru'], { default: undefined })),
  }),
  getEditorUrlBody: t.Object({}, { example: { id: 12312, name: 'Sample Data' } }),
  getEditorUrlResponse200: t.Object({
    response: t.Optional(
      t.String({
        example: 'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
      }),
    ),
  }),
  getEditorUrlResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  getEditorUrlResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  getEditorUrlResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  getEditorUrlResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  getEditorUrlResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplateQuery: t.Object({
    templateId: t.Integer({ maximum: 9007199254740991, example: 19375 }),
    name: t.Optional(t.String({ example: 'My document' })),
    format: t.Optional(
      t.UnionEnum(['pdf', 'html', 'zip', 'xlsx'], { example: 'pdf', default: 'pdf' }),
    ),
    output: t.Optional(
      t.UnionEnum(['base64', 'url', 'I'], { example: 'base64', default: 'base64' }),
    ),
  }),
  mergeTemplateResponse200: t.Object({
    meta: t.Optional(
      t.Object({
        'content-type': t.Optional(
          t.String({ example: 'application/pdf', description: 'Document content type.' }),
        ),
        display_name: t.Optional(
          t.String({
            example: 'a2bd25b8921f3dc7a440fd7f427f90a4',
            description: 'Document name without the file extension.',
          }),
        ),
        encoding: t.Optional(t.String({ example: 'base64', description: 'Document encoding' })),
        name: t.Optional(
          t.String({
            example: 'a2bd25b8921f3dc7a440fd7f427f90a4.pdf',
            description:
              'Document name. This value is automatically generated if name attribute is not defined in request.',
          }),
        ),
      }),
    ),
    response: t.Optional(
      t.String({
        example: 'JVBERi0xLjcKJeLjz9MKNyAwIG9iago8PCAvVHlwZSA...',
        description:
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
      }),
    ),
  }),
  mergeTemplateResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'Authentication failed', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 401, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplateResponse403: t.Object({
    error: t.Optional(
      t.Literal('Your account has exceeded the monthly document generation limit.', {
        example: 'Access not granted',
        description: 'Error description',
      }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplateResponse404: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Entity not found',
          'Resource not found',
          'None of the templates is available for the workspace.',
        ],
        { example: 'Entity not found', description: 'Error description', default: undefined },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 404, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplateResponse422: t.Object({
    error: t.Optional(
      t.UnionEnum(
        [
          'Unable to parse JSON, please check formatting',
          'Required parameter missing',
          'Required parameter missing: template definition not defined',
          'Required parameter missing: template not defined',
        ],
        {
          example: 'Incorrect parameter value',
          description: 'Error description',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 422, description: 'HTTP Error code' }),
    ),
  }),
  mergeTemplateResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
