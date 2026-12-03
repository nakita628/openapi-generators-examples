import { t, type UnwrapSchema } from 'elysia'

export const ConfigurationModel = {
  extensionConfigurationHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'request-timeout': t.Number({ format: 'uint32', minimum: 1 }),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
    'if-none-match': t.Optional(t.String({ pattern: '["][ -~]{1000}["]', maxLength: 1002 })),
    'cache-control': t.String(),
  }),
} as const

export type ConfigurationModel = {
  [k in keyof typeof ConfigurationModel]: UnwrapSchema<(typeof ConfigurationModel)[k]>
}
