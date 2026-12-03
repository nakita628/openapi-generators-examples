import { t, type UnwrapSchema } from 'elysia'
import { WorkspaceSchema } from '../../components/schemas'

export const WorkspacesModel = {
  getWorkspaceQuery: t.Object({ workspaceId: t.String() }),
  getWorkspaceResponse200: t.Object({ response: t.Optional(WorkspaceSchema) }),
  getWorkspaceResponse401: t.Object({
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
  getWorkspaceResponse403: t.Object({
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
  getWorkspaceResponse404: t.Object({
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
  getWorkspaceResponse422: t.Object({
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
  getWorkspaceResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
  deleteWorkspaceQuery: t.Object({ workspaceId: t.String() }),
  deleteWorkspaceResponse200: t.Object({
    response: t.Optional(t.Object({ success: t.Optional(t.Boolean({ example: true })) })),
  }),
  deleteWorkspaceResponse401: t.Object({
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
  deleteWorkspaceResponse403: t.Object({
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
  deleteWorkspaceResponse404: t.Object({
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
  deleteWorkspaceResponse422: t.Object({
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
  deleteWorkspaceResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Internal error', description: 'Error description' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP Error code' }),
    ),
  }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
