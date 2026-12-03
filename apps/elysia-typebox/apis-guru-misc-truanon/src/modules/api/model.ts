import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getProfileQuery: t.Object({
    id: t.Optional(t.String({ example: '{{your-member-id}}' })),
    service: t.Optional(t.String({ example: '{{service-identifier}}' })),
  }),
  getTokenQuery: t.Object({
    id: t.Optional(t.String({ example: '{{your-member-id}}' })),
    service: t.Optional(t.String({ example: '{{service-identifier}}' })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
