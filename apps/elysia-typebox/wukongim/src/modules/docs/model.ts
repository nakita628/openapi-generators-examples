import { t, type UnwrapSchema } from 'elysia'

export const DocsModel = {
  getDocsOpenapiJsonResponse200: t.Object({}),
  getDocsHealthResponse200: t.Object({
    status: t.Optional(t.String({ example: 'ok' })),
    service: t.Optional(t.String({ example: 'docs' })),
    description: t.Optional(t.String({ example: 'WuKongIM API Documentation Service' })),
    endpoints: t.Optional(
      t.Object({
        swagger_ui: t.Optional(t.String({ example: '/docs' })),
        openapi_spec: t.Optional(t.String({ example: '/docs/openapi.json' })),
        health_check: t.Optional(t.String({ example: '/docs/health' })),
      }),
    ),
  }),
} as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
