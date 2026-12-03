import { t, type UnwrapSchema } from 'elysia'

export const PluginsMarketplaceModel = {
  renewMarketplaceLicenseHeaders: t.Object({ 'x-request-id': t.String() }),
} as const

export type PluginsMarketplaceModel = {
  [k in keyof typeof PluginsMarketplaceModel]: UnwrapSchema<(typeof PluginsMarketplaceModel)[k]>
}
