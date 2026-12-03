import { t, type UnwrapSchema } from 'elysia'

export const RiftboundModel = {
  riftboundContentV1GetContentQuery: t.Object({ locale: t.Optional(t.String()) }),
} as const

export type RiftboundModel = {
  [k in keyof typeof RiftboundModel]: UnwrapSchema<(typeof RiftboundModel)[k]>
}
