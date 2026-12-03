import { t, type UnwrapSchema } from 'elysia'

export const HardwareModel = {
  hardwareListResponse200: t.Array(
    t.Object({
      name: t.Optional(t.String({ description: 'The name of the hardware.' })),
      sku: t.Optional(t.String({ description: 'The SKU of the hardware.' })),
    }),
  ),
} as const

export type HardwareModel = {
  [k in keyof typeof HardwareModel]: UnwrapSchema<(typeof HardwareModel)[k]>
}
