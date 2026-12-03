import { t, type UnwrapSchema } from 'elysia'

export const QueuesModel = {
  playMediaOnQueueHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
  }),
  updateActivityOnQueueHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
  }),
} as const

export type QueuesModel = { [k in keyof typeof QueuesModel]: UnwrapSchema<(typeof QueuesModel)[k]> }
