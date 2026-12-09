import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getApiMetadataResponse200: t.Object({
    name: t.Optional(t.String({ example: 'Color Name API' })),
    version: t.Optional(t.String({ example: 'v1' })),
    description: t.Optional(
      t.String({ example: 'API for getting human-friendly names for hex colors' }),
    ),
    endpoints: t.Optional(
      t.Object({
        colors: t.Optional(t.String({ example: '/v1/?values=ff0000,00ff00' })),
        colorsByPath: t.Optional(t.String({ example: '/v1/ff0000,00ff00' })),
        names: t.Optional(t.String({ example: '/v1/names/:query' })),
        lists: t.Optional(t.String({ example: '/v1/lists/' })),
        swatch: t.Optional(t.String({ example: '/v1/swatch/?color=ff0000&name=Red' })),
        docs: t.Optional(t.String({ example: '/v1/docs/' })),
        health: t.Optional(t.String({ example: '/health' })),
      }),
    ),
    documentation: t.Optional(t.String({ example: '/openapi.yaml' })),
    source: t.Optional(t.String({ example: 'https://github.com/meodai/color-name-api' })),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
