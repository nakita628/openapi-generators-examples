import { t, type UnwrapSchema } from 'elysia'

export const SessionConfigurationsModel = {
  getSessionConfigurationsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['mobile', 'web'], { default: undefined })),
  }),
  getSessionConfigurationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getSessionConfigurationsResponse200: t.Object({
    session_configurations: t.Array(
      t.Object({
        type: t.UnionEnum(['mobile', 'web'], {
          example: 'web',
          description: 'The session configuration type (mobile or web)',
          default: undefined,
        }),
        absolute_session_ttl: t.Integer({
          minimum: 600,
          maximum: 18144000,
          example: 3600,
          description: 'Absolute session time to live in seconds',
        }),
        idle_session_ttl: t.Integer({
          minimum: 60,
          maximum: 86400,
          example: 1800,
          description: 'Idle session time to live in seconds',
        }),
      }),
    ),
  }),
  getSessionConfigurationsResponse400: t.Unknown(),
  getSessionConfigurationsResponse401: t.Unknown(),
  getSessionConfigurationsResponse403: t.Unknown(),
  getSessionConfigurationsResponse404: t.Unknown(),
  getSessionConfigurationsResponse429: t.Unknown(),
  updateSessionConfigurationsQuery: t.Object({
    type: t.UnionEnum(['mobile', 'web'], { default: undefined }),
  }),
  updateSessionConfigurationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateSessionConfigurationsBody: t.Object({
    session_configuration: t.Object({
      absolute_session_ttl: t.Integer({
        minimum: 600,
        maximum: 18144000,
        example: 3600,
        description: 'Absolute session time to live in seconds',
      }),
      idle_session_ttl: t.Integer({
        minimum: 60,
        maximum: 15552000,
        example: 600,
        description: 'Idle session time to live in seconds',
      }),
    }),
  }),
  updateSessionConfigurationsResponse200: t.Object({
    session_configurations: t.Array(
      t.Object({
        type: t.UnionEnum(['mobile', 'web'], {
          example: 'web',
          description: 'The session configuration type (mobile or web)',
          default: undefined,
        }),
        absolute_session_ttl: t.Integer({
          minimum: 600,
          maximum: 18144000,
          example: 3600,
          description: 'Absolute session time to live in seconds',
        }),
        idle_session_ttl: t.Integer({
          minimum: 60,
          maximum: 86400,
          example: 1800,
          description: 'Idle session time to live in seconds',
        }),
      }),
    ),
  }),
  updateSessionConfigurationsResponse400: t.Unknown(),
  updateSessionConfigurationsResponse401: t.Unknown(),
  updateSessionConfigurationsResponse403: t.Unknown(),
  updateSessionConfigurationsResponse429: t.Unknown(),
  deleteSessionConfigurationsQuery: t.Object({
    type: t.UnionEnum(['mobile', 'web'], { default: undefined }),
  }),
  deleteSessionConfigurationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteSessionConfigurationsResponse400: t.Unknown(),
  deleteSessionConfigurationsResponse401: t.Unknown(),
  deleteSessionConfigurationsResponse403: t.Unknown(),
  deleteSessionConfigurationsResponse404: t.Unknown(),
  deleteSessionConfigurationsResponse429: t.Unknown(),
} as const

export type SessionConfigurationsModel = {
  [k in keyof typeof SessionConfigurationsModel]: UnwrapSchema<
    (typeof SessionConfigurationsModel)[k]
  >
}
