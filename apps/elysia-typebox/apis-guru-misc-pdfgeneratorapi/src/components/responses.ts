import { t } from 'elysia'
import { TemplateDefinitionSchema, TemplateSchema, WorkspaceSchema } from './schemas'

export const DocumentResponseSchema = t.Object({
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
})

export const EditorUrlResponseSchema = t.Object({
  response: t.Optional(
    t.String({
      example: 'https://us1.pdfgeneratorapi.com/editor/open/2ff98760d39456c4b2cf974fef005ecf',
    }),
  ),
})

export const Error401ResponseSchema = t.Object({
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
})

export const Error403ResponseSchema = t.Object({
  error: t.Optional(
    t.Literal('Your account has exceeded the monthly document generation limit.', {
      example: 'Access not granted',
      description: 'Error description',
    }),
  ),
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 403, description: 'HTTP Error code' }),
  ),
})

export const Error404ResponseSchema = t.Object({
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
})

export const Error422ResponseSchema = t.Object({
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
})

export const Error500ResponseSchema = t.Object({
  error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
  ),
})

export const ListOfTemplatesResponseSchema = t.Object({
  response: t.Optional(t.Array(TemplateSchema)),
})

export const SuccessResponseSchema = t.Object({
  response: t.Optional(t.Object({ success: t.Optional(t.Boolean({ example: true })) })),
})

export const TemplateConfigResponseSchema = t.Object({
  response: t.Optional(TemplateDefinitionSchema),
})

export const WorkspaceResponseSchema = t.Object({ response: t.Optional(WorkspaceSchema) })
