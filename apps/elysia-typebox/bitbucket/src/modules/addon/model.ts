import { t, type UnwrapSchema } from 'elysia'

export const AddonModel = {
  getAddonByAddon_keyClientKeyParams: t.Object({ addon_key: t.String() }),
} as const

export type AddonModel = { [k in keyof typeof AddonModel]: UnwrapSchema<(typeof AddonModel)[k]> }
